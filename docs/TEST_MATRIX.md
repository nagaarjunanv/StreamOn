# Playback validation matrix

| ID | Provider | Scenario | Expected result | Result |
|---|---|---|---|---|
| O1-01 | Option 1 | Valid IMDb ID, provider online | Player initializes and playback begins | Not run |
| O1-02 | Option 1 | Missing/invalid IMDb ID | Clear error; no endless spinner | Not run |
| O1-03 | Option 1 | Provider unavailable | Timeout and actionable error | Not run |
| O1-04 | Option 1 | Slow/offline network | Graceful failure and retry path | Not run |
| O2-01 | Option 2 | Start in portrait | Video remains usable in portrait | Not run |
| O2-02 | Option 2 | Enter fullscreen | Landscape viewport and 16:9 content presentation where provider supports it | Not run |
| O2-03 | Option 2 | Exit fullscreen | Previous orientation restored | Not run |
| O2-04 | Option 2 | Android Back | Return safely without stuck orientation | Not run |
| O2-05 | Option 2 | Orientation plugin unavailable | No crash; usable fallback | Not run |
