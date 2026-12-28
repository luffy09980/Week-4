const mongoose = require('mongoose');
// connection string is in the .env file
process.loadEnvFile(__dirname + '/.env');
const MONGO_URI = process.env.MONGO_URI;

// Task 1: Extended Schema with 'city' field
const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number,
    city: String, 
});

const Person = mongoose.model(
    'modelname',
    PersonSchema,
    'personCollection'
);

async function insertOne() {
    const doc1 = new Person({
        name: 'NHQ',
        age: 32,
        gender: 'Male',
        salary: 1234,
        city: 'London'
    });
    const savedDoc = await doc1.save();
    console.log('One document inserted');
    console.log(savedDoc);
}

async function insertMany() {
    const manypersons = [
        { name: 'SimonNHQ', age: 42, gender: 'Male', salary: 3456, city: 'London' },
        { name: 'NeeshaNN', age: 53, gender: 'Female', salary: 1000, city: 'Manchester' },
        { name: 'MaryNHQ', age: 27, gender: 'Female', salary: 5402, city: 'London' },
        { name: 'MikeNJQ', age: 40, gender: 'Male', salary: 4519, city: 'Birmingham' }
    ];
    const result = await Person.insertMany(manypersons);
    console.log('Many documents inserted');
    console.log(result);
}

// Find all documents
async function findAll() {
    const docs = await Person.find({})
        .sort({ salary: 1 })
        .select('name salary age city')
        .limit(100);
    console.log("Showing multiple documents");
    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary, doc.city);
    });
}

// Task 3: Create a Query to return people from a specific city
async function findByCity() {
    const targetCity = 'London';
    const docs = await Person.find({ city: targetCity })
        .sort({ salary: 1 })
        .select('name salary age city');
    
    console.log(`People living in ${targetCity}:`);
    docs.forEach(doc => {
        console.log(`Name: ${doc.name}, Age: ${doc.age}, Salary: ${doc.salary}, City: ${doc.city}`);
    });
}

// Find females with age >= 30
async function findFemalesOver30() {
    const givenAge = 30;
    const docs = await Person.find({
        gender: 'Female',
        age: { $gte: givenAge }
    })
    .sort({ salary: 1 })
    .select('name salary age city')
    .limit(10);
    
    console.log(`Females aged ${givenAge} or above:`);
    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary, doc.city);
    });
}

// Count all documents
async function countDocuments() {
    const count = await Person.countDocuments();
    console.log("Total Documents Count:", count);
}

// Delete documents where age >= 45
async function deleteManyPersons() {
    const result = await Person.deleteMany({
        age: { $gte: 45 }
    });
    console.log("Deleted documents:", result);
}

// Update all females' salary to 5555
async function updateManyPersons() {
    const result = await Person.updateMany(
        { gender: "Female" },
        { salary: 5555 }
    );
    console.log("Update successful");
    console.log(result);
}

// Main execution function
async function main() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        await insertOne();
        await insertMany();
        await findAll();
        await findByCity(); // Executing the new city query task
        await findFemalesOver30();
        await countDocuments();
        await deleteManyPersons();
        await updateManyPersons();

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await mongoose.connection.close();
        console.log('Connection closed');
    }
}

main();