"""Generate the portfolio's retail report with Python 3 and SQLite only."""
import csv
import io
import json
import sqlite3
from pathlib import Path


def generate():
    """Produce a deterministic CSV feed, including a retry and two bad lines."""
    stream = io.StringIO()
    writer = csv.writer(stream)
    writer.writerow(["order_id", "line_id", "month", "area", "qty", "price_paise"])
    for i in range(1, 1201):
        for j in range(1, 2 + (i % 4)):
            writer.writerow([i, j, 1 + (i - 1) // 200, 1 + i % 3,
                             1 + (i * j) % 5, 100 * (39 + ((i * 43 + j * 29) % 490))])
    writer.writerows([[1, 1, 1, 2, 2, 11100], [1201, 1, 6, 99, 1, 2000],
                      [1202, 1, 6, 2, -1, 5000]])
    return stream.getvalue()


def setup(db):
    db.executescript("""
    PRAGMA foreign_keys=ON;
    CREATE TABLE area(id INTEGER PRIMARY KEY, name TEXT UNIQUE);
    INSERT INTO area VALUES (1, 'East'), (2, 'West'), (3, 'North');
    CREATE TABLE sale(
      order_id INTEGER CHECK(order_id>0), line_id INTEGER CHECK(line_id>0),
      month INTEGER CHECK(month BETWEEN 1 AND 6), area INTEGER REFERENCES area,
      qty INTEGER CHECK(qty>0), price_paise INTEGER CHECK(price_paise>=0),
      PRIMARY KEY(order_id,line_id)
    );
    CREATE VIEW orders AS
      SELECT month, area, order_id, SUM(qty*price_paise) AS amount
      FROM sale GROUP BY month, area, order_id;
    """)


def load(db, feed):
    audit = dict(loaded=0, repeats=0, rejected=0)
    with db:
        for row in csv.DictReader(io.StringIO(feed)):
            try:
                values = tuple(int(row[k]) for k in
                               ('order_id','line_id','month','area','qty','price_paise'))
                order, line, month, region, *_ = values
                if db.execute("SELECT 1 FROM sale WHERE order_id=? AND (area<>? OR month<>?)",
                              (order,region,month)).fetchone():
                    raise ValueError("Conflicting order details")
                old = db.execute("SELECT * FROM sale WHERE order_id=? AND line_id=?",
                                 (order,line)).fetchone()
                if old and old != values:
                    raise ValueError("Conflicting line")
                if old:
                    audit['repeats'] += 1
                else:
                    db.execute("INSERT INTO sale VALUES (?,?,?,?,?,?)",values)
                    audit['loaded'] += 1
            except (ValueError, TypeError, sqlite3.IntegrityError):
                audit['rejected'] += 1
    return audit


def report(db):
    return [dict(month=m, region=r, orders=n, paise=p) for m,r,n,p in db.execute("""
      SELECT month, name, COUNT(*), SUM(amount)
      FROM orders JOIN area ON orders.area=area.id
      GROUP BY month, name ORDER BY month, name
    """)]


def run():
    db = sqlite3.connect(':memory:')
    setup(db)
    feed = generate()
    first = load(db,feed)
    data = report(db)
    assert first == dict(loaded=3000, repeats=1, rejected=2)
    assert len(data)==18 and sum(i['orders'] for i in data)==1200
    assert sum(i['paise'] for i in data)==db.execute(
        'SELECT SUM(qty*price_paise) FROM sale').fetchone()[0]
    second = load(db,feed)
    assert second == dict(loaded=0, repeats=3001, rejected=2)
    assert report(db)==data
    db.close()
    return dict(audit=first, replay=second, rows=data)


if __name__ == '__main__':
    target=Path(__file__).resolve().parents[1]/'src'/'retail.json'
    result=json.dumps(run(),indent=2)+'\n'
    import sys
    if '--check' in sys.argv:
        assert target.read_text(encoding='utf-8') == result, 'Stale retail snapshot'
        print('Retail totals, rejected rows and batch replay passed')
    else:
        target.write_text(result,encoding='utf-8')
