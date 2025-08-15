import express from "express";
import axios from "axios";
import dotenv from "dotenv"

dotenv.config()

const app = express();
const port = 3000;
const API_URL = "https://secrets-api.appbrewery.com/";

const myUsername = process.env.API_USERNAME;
const myPassword = process.env.PASSWORD;
const myAPIKey = process.env.API_KEY;
const myBearerToken = process.env.BEARER_TOKEN;

app.get("/", (req, res) => {
  res.render("index.ejs", { content: "API Response." });
});

app.get("/noAuth", async (req, res) => {
  try{
    const response = await axios.get(`${API_URL}random`);
    const result = JSON.stringify(response.data)

    res.render("index.ejs", { content: result })

  } catch(error){
    res.render("index.ejs", {
      content: error.message
    })
  }
});

app.get("/basicAuth", async (req, res) => {
  try{
    const response = await axios.get(`${API_URL}all?page=2`, {
      auth: {
        username: myUsername,
        password: myPassword
      }
    });
    const result = JSON.stringify(response.data, null, 2)

    res.render("index.ejs", { content: result })

  } catch(error){
    res.render("index.ejs", {
      content: error.message
    })
  }
});

app.get("/apiKey", async (req, res) => {
  try{
    const response = await axios.get(`${API_URL}filter?score=5&apiKey=${myAPIKey}`);
    const result = JSON.stringify(response.data, null, 2)

    res.render("index.ejs", { content: result })

  } catch(error){
    res.render("index.ejs", {
      content: error.message
    })
  }
});

app.get("/bearerToken", async (req, res) => {
  try{
    const response = await axios.get(`${API_URL}secrets/41`, {
      headers: {
        Authorization: `Bearer ${myBearerToken}`
      }
    });
    const result = JSON.stringify(response.data, null, 2)

    res.render("index.ejs", { content: result })

  } catch(error){
    res.render("index.ejs", {
      content: error.message
    })
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
