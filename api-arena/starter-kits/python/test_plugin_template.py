from plugin_template import fetch, normalize


class FakeResponse:
    def __init__(self, payload):
        self._payload = payload

    def raise_for_status(self):
        pass

    def json(self):
        return self._payload


class FakeHttp:
    def __init__(self, payload):
        self.payload = payload
        self.calls = []

    def get(self, url, params=None):
        self.calls.append((url, params))
        return FakeResponse(self.payload)


def test_fetch_calls_upstream_with_params():
    fake_http = FakeHttp({"id": "123", "name": "Example"})
    raw = fetch({"id": "123"}, http=fake_http)
    assert fake_http.calls[0][1] == {"id": "123"}
    assert raw["id"] == "123"


def test_normalize_returns_shared_shape():
    result = normalize({"id": "123", "name": "Example"})
    assert result["source"] == "example-provider"
    assert "data" in result
