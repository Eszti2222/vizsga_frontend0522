import axios from react;

export const getEsemenyek= async(adat)=>{
    const response = await axios.get(`/api/esemenyek`);
    return response.data;
}

export const getKategoriak= async(adat)=>{
    const response = await axios.get(`/api/kategoriak`);
    return response.data;
}

export const modositEsemeny= async(adat)=>{
    const response = await axios.get(`/api/esemeny`);
    return response.data;
}

export const torolEsemeny= async(adat)=>{
    const response = await axios.get(`/api/esemenyek/${id}`);
    return response.data;
}



/*
végpontok
GET /esemenyek
GET /kategoriak
PUT /esemeny
Delete /esemeny/{id}
*/
