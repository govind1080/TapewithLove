import sqlite3
import uuid
import re

DATABASE = "models.db"


def get_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def initialize_database():

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""

        CREATE TABLE IF NOT EXISTS mixtapes(

            uuid TEXT PRIMARY KEY,

            theme TEXT NOT NULL,

            title TEXT NOT NULL,

            letter TEXT NOT NULL,

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

        )

    """)

    cur.execute("""

        CREATE TABLE IF NOT EXISTS songs(

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            mixtape_uuid TEXT,

            track_id TEXT,

            position INTEGER,

            FOREIGN KEY(mixtape_uuid)
            REFERENCES mixtapes(uuid)

        )

    """)

    conn.commit()
    conn.close()


def extract_track_id(url):
    """
    Extracts the Spotify track ID from a Spotify track URL.

    Example:
    https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC
    ->
    4uLU6hMCjMI75M1A2tKUQC
    """

    if not url:
        return None

    match = re.search(r"track/([A-Za-z0-9]+)", url)

    if match:
        return match.group(1)

    return None


def save_mixtape(theme, title, letter, songs):

    conn = get_connection()
    cur = conn.cursor()

    mixtape_uuid = str(uuid.uuid4())

    cur.execute("""

        INSERT INTO mixtapes(

            uuid,
            theme,
            title,
            letter

        )

        VALUES (?, ?, ?, ?)

    """, (

        mixtape_uuid,
        theme,
        title,
        letter

    ))

    position = 1

    for song in songs:

        if not song.strip():
            continue

        track_id = extract_track_id(song)

        if not track_id:
            continue

        cur.execute("""

            INSERT INTO songs(

                mixtape_uuid,
                track_id,
                position

            )

            VALUES (?, ?, ?)

        """, (

            mixtape_uuid,
            track_id,
            position

        ))

        position += 1

    conn.commit()
    conn.close()

    return mixtape_uuid

def get_mixtape(mixtape_uuid):

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""

        SELECT *

        FROM mixtapes

        WHERE uuid = ?

    """, (mixtape_uuid,))

    mixtape = cur.fetchone()

    conn.close()

    return mixtape


def get_songs(mixtape_uuid):

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""

        SELECT track_id

        FROM songs

        WHERE mixtape_uuid = ?

        ORDER BY position

    """, (mixtape_uuid,))

    songs = cur.fetchall()

    conn.close()

    return songs