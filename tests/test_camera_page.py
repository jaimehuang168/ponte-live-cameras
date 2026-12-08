"""Check the camera links that are available before any scripts or streams load."""
from html.parser import HTMLParser
from pathlib import Path
import unittest


class CameraPage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.players = []
        self.videos = []
        self.links = []
        self.labels = []

    def handle_starttag(self, tag, attrs):
        element = dict(attrs)
        if tag == "iframe":
            self.players.append(element)
        elif tag == "video":
            self.videos.append(element)
        elif tag == "a":
            self.links.append(element)

    def handle_data(self, data):
        self.labels.append(data.strip().casefold())


class CameraPageTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = CameraPage()
        cls.page.feed((Path(__file__).resolve().parents[1] / "index.html").read_text(encoding="utf-8"))

    def test_initial_view_contains_the_customs_camera(self):
        self.assertTrue(any(
            player.get("src") == "https://megaeletronicosponte.netlify.app/" and player.get("title")
            for player in self.page.players
        ), "Opening the app must load the customs camera on the page")

    def test_unverified_source_is_not_advertised_as_playing(self):
        self.assertNotIn("ao vivo", self.page.labels)

    def test_camera_picker_keeps_each_source_directly_accessible(self):
        views = {a["data-camera"]: a for a in self.page.links if "data-camera" in a}
        expected = {
            "customs": "https://megaeletronicosponte.netlify.app/",
            "intersection": "https://megacruzamento.netlify.app/",
            "bridgeDeck": "https://5b33b873179a2.streamlock.net:1443/camerapontefoz/camerapontefoz.stream/playlist.m3u8",
            "brazilAccess": "https://5b33b873179a2.streamlock.net:1443/camerafozaduana/camerafozaduana.stream/playlist.m3u8",
        }
        self.assertEqual({key: link["href"] for key, link in views.items()}, expected)
        self.assertEqual([link["href"] for link in views.values() if link.get("aria-current") == "true"],
                         [self.page.players[0]["src"]])
        for key in ("customs", "intersection"):
            self.assertEqual(views[key].get("target"), "_blank")

    def test_catve_views_share_the_inline_player_and_have_distinct_bookmarks(self):
        streams = {a["data-camera"]: a for a in self.page.links if "data-stream" in a}
        self.assertEqual({camera: a["data-stream"] for camera, a in streams.items()},
                         {"bridgeDeck": "bridge", "brazilAccess": "aduana"})
        frame_name = self.page.players[0].get("name")
        self.assertTrue(frame_name)
        for link in streams.values():
            self.assertEqual(link.get("target"), frame_name)
        self.assertEqual(len(self.page.videos), 1)
        self.assertTrue({"playsinline", "controls", "autoplay", "muted"}.issubset(self.page.videos[0]))
        links = {a["href"] for a in self.page.links}
        self.assertNotIn("https://catve.com/ponte-da-amizade", links)
        self.assertNotIn("https://catve.com/aduana", links)

    def test_camera_links_work_even_if_the_embed_fails(self):
        links = {a.get("href") for a in self.page.links if a.get("target") == "_blank"}
        self.assertIn("https://megaeletronicosponte.netlify.app/", links)
        self.assertIn("https://atacadoconnect.com/camera-da-ponte-da-amizade-ao-vivo", links)
        for direction in ("brasil", "paraguai"):
            with self.subTest(direction=direction):
                self.assertIn(
                    f"https://foz.portaldacidade.com/cameras-ao-vivo/ponte-da-amizade-sentido-{direction}",
                    links,
                )


if __name__ == "__main__":
    unittest.main()
