export const buildQuery = ({
    name, 
    status,
    page
}) => {
    const parameters = new URLSearchParams();

    if(name){
        parameters.set('name', name);
    }
    if(status){
        parameters.set('status', status);
    }
    if(page){
        parameters.set('page', page);
    }

    return parameters.toString();
}