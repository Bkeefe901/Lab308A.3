// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./databases.mjs";

async function getUserData(id) {
    const dbs = {
        db1: db1,
        db2: db2,
        db3: db3
    };
    try {
        const whichDB = await central(id);
        const userInfo = await dbs[whichDB](id);
        const privateInfo = await vault(id);
        const fullId = { id, ...privateInfo, ...userInfo };
        console.log(fullId);
    } catch (error) {
        console.error("Error occured:", error.message);

    }


}

getUserData(8);


// with promise.all()

// async function getUserData(id) {
//     const dbs = {
//         db1: db1,
//         db2: db2,
//         db3: db3
//     };
//     try {
//         const whichDB = await central(id);
//         //const userInfo = await dbs[whichDB](id);
//         //const privateInfo = await vault(id);
//         const [userInfo, privateInfo] =  await Promise.all([
//             dbs[whichDB](id),
//             vault(id)
//             ]);
//         const fullId = { id, ...privateInfo, ...userInfo };
//         console.log(fullId);
//     } catch (error) {
//         console.error("Error occured:", error.message);

//     }




// }


//getUserData(3);


// With then catch

// function getUserData(id) {
//     const dbs = {
//         db1: db1,
//         db2: db2,
//         db3: db3
//     };
//     let result = central(id)
//         .then(dbValue => 
//             dbs[dbValue](id).then((basicInfo) => ({dbValue, basicInfo}))
//         )
//         .then(({dbValue, basicInfo}) => 
//             vault(id).then((personalInfo) => ({id,...basicInfo,...personalInfo}))
//         )
//         .catch((err) => console.error(`error - ${err.message}`))
        

// }

// (getUserData(8).then((res) => console.log(res)));


// Expected return:
// {
//     id: number,
//     name: string,
//     username: string,
//     email: string,
//     address: {
//       street: string,
//       suite: string,
//       city: string,
//       zipcode: string,
//       geo: {
//         lat: string,
//         lng: string
//       }
//     },
//     phone: string,
//     website: string,
//     company: {
//       name: string,
//       catchPhrase: string,
//       bs: string
//     }
// }