from flask import Flask, render_template, request
from database import (
    initialize_database,
    save_mixtape,
    get_mixtape,
    get_songs
)
from flask import request, jsonify

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")

@app.route("/create")
def create():

    theme = request.args.get("theme", "vintage")

    return render_template(
        "create.html",
        theme=theme
    )

@app.route("/publish", methods=["POST"])
def publish():

    data = request.get_json()

    theme = data.get("theme")
    title = data.get("title")
    letter = data.get("letter")
    songs = data.get("songs", [])

    if not title.strip():

        return jsonify({

            "success": False,
            "message": "Please enter a title."

        }), 400

    if not letter.strip():

        return jsonify({

            "success": False,
            "message": "Please write a letter."

        }), 400

    uuid = save_mixtape(

        theme,
        title,
        letter,
        songs

    )

    return jsonify({

        "success": True,
        "uuid": uuid

    })

@app.route("/tape/<uuid>")
def recipient(uuid):

    mixtape = get_mixtape(uuid)

    if mixtape is None:
        return "Mixtape not found", 404

    songs = get_songs(uuid)

    return render_template(

        "recipient.html",

        mixtape=mixtape,
        songs=songs

    )

if __name__ == "__main__":
    initialize_database()
    app.run(debug=True)

