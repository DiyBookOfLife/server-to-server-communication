// Task 4: Fetch from an External API
// For this lab, we will use the Useless Facts API , which provides random facts and requires no API key.
// The endpoint for a random fact is https://uselessfacts.jsph.pl/api/v2/facts/random.
// Inside your /api/fun-fact route handler, use axios to make a GET request to this URL.
// Remember to use async/await and wrap your API call in a try...catch block to handle potential errors.

import express from "express";
import axios from "axios";

const app = express();

const port = 3001;

app.get("/api/fun-fact", async (req, res) => {
  try {
    const response = await axios.get(
      "https://uselessfacts.jsph.pl/api/v2/facts/random",
    );
    const transformedData = {
      fact: response.data.text,
    };
    return res.json(transformedData);
  } catch (error) {
    res.status(502).json({ message: "A network error occured" });
  }
});

app.listen(port, () => {
  console.log("Server is running on port: " + port);
});

// {
//   "id": "9173944d82793496d7c2e7eb917c3d29",
//   "text": "Rugby, North Dakota is the geographical center of North America.",
//   "source": "djtech.net",
//   "source_url": "https://www.djtech.net/humor/shorty_useless_facts.htm",
//   "language": "en",
//   "permalink": "https://uselessfacts.jsph.pl/api/v2/facts/9173944d82793496d7c2e7eb917c3d29"
// }
