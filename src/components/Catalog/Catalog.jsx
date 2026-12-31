import classes from './Catalog.module.css'
import { EmptyState, Card, Loader } from '../../components'
import { useState, useEffect } from 'react'

const API = 'http://localhost:3000/cards'

export const Catalog = () => {
    const [cards, setCards] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const getCards = async () => {
            try {
                const response = await fetch(API)

                if (!response.ok) {
                    throw new Error(`Ошибка HTTP: ${response.status}`)
                }

                setCards(await response.json())
            } catch (err) {
                console.error(err)
                setError(err)
            } finally {
                setIsLoading(false)
            }
        }

        getCards()
    }, [])

    const renderCatalog = () => {
        if (isLoading) {
            return <Loader />
        }

        if (error) {
            return (
                <EmptyState
                    icon='⚠️'
                    title='Не удалось загрузить объекты'
                    text='Попробуйте обновить страницу чуть позже.'
                />
            )
        }

        if (cards.length === 0) {
            return (
                <EmptyState
                    icon='🔍'
                    title='Объекты не найдены'
                    text='Сейчас в каталоге нет предложений. Оставьте заявку, и мы подберём жильё под ваш запрос.'
                />
            )
        }

        return (
            <div className={classes.catalog__grid}>
                {cards.map((card) => (
                    <Card card={card} key={card.id} />
                ))}
            </div>
        )
    }

    return (
        <div className={classes.catalog}>
            <section className={classes.catalog__section}>
                <span className={classes.catalog__label}>Каталог</span>
                <h1 className={classes.catalog__title}>Популярные предложения</h1>

                {renderCatalog()}
            </section>
        </div>
    )
}