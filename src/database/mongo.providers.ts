import { MongoClient } from 'mongodb';

export const mongoClient = new MongoClient(process.env.MONGO_URI || 'mongodb://localhost:27017/crmdb')

export const connectMongo = async () => {
  await mongoClient.connect()
  console.log('MongoDB connected');
}

export const getMongoDb = (dbName = 'crm') => {
  return mongoClient.db(dbName)
}

export const mongoProviders = [
  {
    provide: 'MONGO_CLIENT',
    useValue: mongoClient,
  },
]