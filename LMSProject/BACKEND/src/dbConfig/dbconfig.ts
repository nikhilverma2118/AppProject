import "reflect-metadata"
import { DataSource } from "typeorm"
export const dataSourceApp=new DataSource({
    type:"postgres",
    host:"localhost",
    port:5432,
    username:"postgres",
    password:"211869@nikhil",
    database:"lms",
    synchronize:true,
    entities:["src/Entities/**/*.ts"],
    migrations:["src/Entities/migration/**/*.ts"],
    subscribers:["src/Entities/subscribers/**/*.ts"]
})