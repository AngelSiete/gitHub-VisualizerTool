import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
} from '@apollo/client';
import { onError } from '@apollo/client/link/error';

const errorLink = onError(({graphQLErrors, networkError})=>{
    if (graphQLErrors){
        graphQLErrors.forEach(({message,locations,path})=>{
            console.error(`[GraphQl error] : Message: ${message}; location: ${locations}; path: ${path}`)
        })
    }
    if (networkError){
        console.error(`[Newtwork Error] : ${networkError}`)
    }
}) 

const GITHUB_GRAPHQL_API = 'https://api.github.com/graphql'

const httplink = new HttpLink({
    uri: GITHUB_GRAPHQL_API,
    headers:{
        Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`
    }
})

const link = ApolloLink.from([errorLink, httplink])

const client = new ApolloClient({
    link, cache: new InMemoryCache()
})

export default client;