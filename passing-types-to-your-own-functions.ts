const makeFetch = <T>(url: string): Promise<T> => {
    return fetch(url).then((res) => res.json());
}

makeFetch<{ firstName: string; lastName: string }>(
    "api/endpoint"
).then((res) => {
    console.log(res);
});

//through that generic now we got explicit infrence of what res is all about
//  which is the actually piece of data that is being returned by the promise