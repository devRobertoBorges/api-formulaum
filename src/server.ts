import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true});

server.register(cors, {
    origin: "*"
});

const teams =  [{id:1, name: "ferrari", base: "Woking, United Kingdon"}, 
                {id:2, name: "mercedes", base: "Brackley, United Kingdon"},
                {id:3, name: "Red Bull", base: "MIlton Kanes, United Kingdon"}
            ];

const drivers = [{id:1, name:"Airton Sena", team: "Malboro"},
                 {id:2, name:"Rubinho Barrichelo", team: "Malboro"},
            ];
                    
server.get("/teams", async(request, respose)=> {
    respose.type("application/json").code(200);
    
    return {teams}
});

server.get("/drivers", async(request, response)=> {
    response.type('application/json').code(200);

    return {drivers}
});

interface DriverParams{
    id: string;
};

server.get<{Params: DriverParams}>("/drivers/:id", async(request,response)=> {
    const id = parseInt(request.params.id);
    const driver = drivers.find( d => d.id === id);

    if(!driver){
        response.type("application/json").code(404);
        return { message: "Driver not found"};
    } else {
        response.type("application/json").code(200);
        return { driver } 
    }
});

server.listen({port: 3333}, ()=> {
    console.log('Server init');
});