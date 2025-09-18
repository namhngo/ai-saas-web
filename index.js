const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://nathanngo010203:nDLfb9ruGkdS7Bus@cluster0.hv0fmtt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1
  }
});

const fs = require('fs');

async function run() {
  try {
    await client.connect();
    const db = client.db("CheckinsDB");
    const collection = db.collection("demo");

    const hotels = await collection.find({}).toArray();
    
    // Save data to a JSON file
    fs.writeFileSync('hotelsData.json', JSON.stringify(hotels, null, 2), 'utf-8');

    hotels.forEach((hotel, index) => {
      console.log(`Hotel ${index + 1}: ${hotel.name}`);
      console.log('Address:', hotel.address);
      console.log('Rooms Details:');
      hotel.rooms.forEach((room, idx) => {
        console.log(` Room ${idx + 1}:`, room);
      });
    });

  } catch (err) {
    console.error("Failed to fetch hotels:", err);
  } finally {
    await client.close();
  }
}

run().catch(console.dir);

