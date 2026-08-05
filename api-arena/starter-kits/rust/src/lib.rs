//! TODO: describe the provider here, e.g.
//! "Weather plugin -- Open-Meteo, no API key required. https://open-meteo.com/en/docs"

use serde_json::Value;
use std::collections::HashMap;

pub const BASE_URL: &str = "https://api.example.com/v1/thing"; // TODO

/// Mirrors the JS contract's `fetchImpl` injection point: callers pass in
/// whatever performs the HTTP call, so tests can supply a stub instead of
/// hitting the network.
pub trait HttpClient {
    fn get_json(&self, url: &str) -> Result<Value, String>;
}

pub fn fetch(params: &HashMap<String, String>, http: &dyn HttpClient) -> Result<Value, String> {
    // TODO: build the upstream URL from `params`
    let id = params.get("id").cloned().unwrap_or_default();
    let url = format!("{BASE_URL}?id={id}");
    http.get_json(&url)
}

pub struct Normalized {
    pub source: String,
    pub data: Value,
}

pub fn normalize(raw: &Value) -> Normalized {
    // TODO: map the provider's raw response into a stable, minimal shape.
    Normalized {
        source: "example-provider".to_string(), // TODO
        data: raw.clone(),                      // TODO
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    struct FakeHttp {
        payload: Value,
    }

    impl HttpClient for FakeHttp {
        fn get_json(&self, _url: &str) -> Result<Value, String> {
            Ok(self.payload.clone())
        }
    }

    #[test]
    fn fetch_and_normalize_round_trip() {
        let http = FakeHttp { payload: json!({ "id": "123", "name": "Example" }) };
        let mut params = HashMap::new();
        params.insert("id".to_string(), "123".to_string());

        let raw = fetch(&params, &http).expect("fetch should succeed");
        let normalized = normalize(&raw);

        assert_eq!(normalized.source, "example-provider");
        assert_eq!(normalized.data["id"], "123");
    }
}
