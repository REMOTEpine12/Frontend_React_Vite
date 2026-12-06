import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Catalog from '../../catalogos/catalogo.libros'
import type { Book, FavoriteBook } from '../../catalogos/types'
import * as bookService from '../../catalogos/services/bookService'
import * as favoriteBookService from '../../catalogos/services/favoriteBookService'

const book: Book = {
    id: '27',
    title: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    category: 'Literatura',
    year: 1967,
    isbn: '9780307474728',
    description: 'Una novela.',
    cover: '',
    available: true,
    location: 'Nivel 2'
}

const favorite: FavoriteBook = {
    idFavoriteBooks: '81',
    idBooks: '27',
    estatus: true
}

describe('catalog favorites', () => {
    beforeEach(() => {
        sessionStorage.setItem('authSession', JSON.stringify({
            accessToken: 'access-token'
        }))
        vi.spyOn(bookService, 'getBooks').mockResolvedValue([book])
        vi.spyOn(favoriteBookService, 'getFavoriteBooks').mockResolvedValue([])
        vi.spyOn(favoriteBookService, 'addFavoriteBook').mockResolvedValue(favorite)
        vi.spyOn(favoriteBookService, 'removeFavoriteBook').mockResolvedValue()
    })

    it('persists favorites in the backend and removes them by their favorite record ID', async () => {
        render(<Catalog />)

        const addButton = await screen.findByRole('button', { name: /agregar a favoritos/i })
        fireEvent.click(addButton)

        await waitFor(() => {
            expect(favoriteBookService.addFavoriteBook).toHaveBeenCalledWith('27', 'access-token')
            expect(screen.getByRole('button', { name: /favoritos \(1\)/i })).toBeInTheDocument()
        })

        fireEvent.click(screen.getByRole('button', { name: /favoritos \(1\)/i }))
        const removeButton = await screen.findByRole('button', { name: /quitar de favoritos/i })
        fireEvent.click(removeButton)

        await waitFor(() => {
            expect(favoriteBookService.removeFavoriteBook).toHaveBeenCalledWith('81', 'access-token')
            expect(screen.getByRole('button', { name: /favoritos \(0\)/i })).toBeInTheDocument()
        })
    })
})
