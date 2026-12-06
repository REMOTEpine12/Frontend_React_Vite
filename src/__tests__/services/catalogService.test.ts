import { AxiosHeaders, type AxiosAdapter } from 'axios'
import { afterEach, describe, expect, it } from 'vitest'
import CustomAxios from '../../utility/customAxios'
import { getBooks } from '../../catalogos/services/bookService'
import {
    addFavoriteBook,
    getFavoriteBooks,
    removeFavoriteBook
} from '../../catalogos/services/favoriteBookService'

describe('catalog services', () => {
    const originalAdapter = CustomAxios.defaults.adapter

    afterEach(() => {
        CustomAxios.defaults.adapter = originalAdapter
    })

    it('loads backend books and maps database fields while keeping hardcoded covers', async () => {
        let requestedUrl = ''
        CustomAxios.defaults.adapter = (async (config) => {
            requestedUrl = `${config.baseURL}${config.url}`
            return {
                data: {
                    data: [{
                        id_books: '27',
                        title: 'Cien años de soledad',
                        author: 'Gabriel García Márquez',
                        category: 'Literatura',
                        year: 1967,
                        isbn: '9780307474728',
                        description: null,
                        cover_url: 'https://backend.example/cover.jpg',
                        available: true,
                        location: 'Nivel 2'
                    }]
                },
                status: 200,
                statusText: 'OK',
                headers: new AxiosHeaders(),
                config
            }
        }) satisfies AxiosAdapter

        const books = await getBooks()

        expect(requestedUrl).toBe('/api/books')
        expect(books).toEqual([{
            id: '27',
            title: 'Cien años de soledad',
            author: 'Gabriel García Márquez',
            category: 'Literatura',
            year: 1967,
            isbn: '9780307474728',
            description: 'Sin descripción disponible.',
            cover: 'https://covers.openlibrary.org/b/isbn/9780307474728-L.jpg',
            available: true,
            location: 'Nivel 2'
        }])
    })

    it('authenticates favorite requests and uses the favorite record ID for deletion', async () => {
        const requests: Array<{ url: string; method: string; authorization: unknown; body: unknown }> = []
        CustomAxios.defaults.adapter = (async (config) => {
            requests.push({
                url: `${config.baseURL}${config.url}`,
                method: config.method ?? '',
                authorization: config.headers.get('Authorization'),
                body: config.data ? JSON.parse(String(config.data)) : undefined
            })

            const data = config.method === 'get'
                ? { data: [{ id_favorite_books: '81', id_books: '27', estatus: true }] }
                : { data: { id_favorite_books: '81', id_books: '27', estatus: true } }

            return {
                data,
                status: config.method === 'post' ? 201 : config.method === 'delete' ? 204 : 200,
                statusText: 'OK',
                headers: new AxiosHeaders(),
                config
            }
        }) satisfies AxiosAdapter

        const favorites = await getFavoriteBooks('access-token')
        const created = await addFavoriteBook('27', 'access-token')
        await removeFavoriteBook(String(created.idFavoriteBooks), 'access-token')

        expect(favorites[0].idFavoriteBooks).toBe('81')
        expect(requests.map(({ url, method }) => [method, url])).toEqual([
            ['get', '/api/favorite-books'],
            ['post', '/api/favorite-books'],
            ['delete', '/api/favorite-books/81']
        ])
        expect(requests.every(({ authorization }) => authorization === 'Bearer access-token')).toBe(true)
        expect(requests[1].body).toEqual({ id_books: '27' })
    })
})
