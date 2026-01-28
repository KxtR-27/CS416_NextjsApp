export type user = {
    id: string;
    name: string;
};

export const fetchNames = async () => {
	const url = "https://www.usemodernfullstack.dev/api/v1/users";

    const names: user[] = await fetch(url)
                .then(response => response.json())
                .then(data => {return data})
                .catch(error => {
                    return [{id: "error", name: `${error}`}] as user[]
                });
    
    return names;
}