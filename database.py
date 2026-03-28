import psycopg2

def save_to_db(incident, logs, result):
    conn = psycopg2.connect(
        dbname="rootcause_db",
        user="FD",
        password="",
        host="localhost",
        port="5432"
    )

    cur = conn.cursor()

    cur.execute(
        "INSERT INTO incidents (incident, logs, result) VALUES (%s, %s, %s)",
        (incident, logs, result)
    )

    conn.commit()
    conn.close()