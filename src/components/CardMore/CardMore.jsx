import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { EmptyState } from '../../components'
import classes from './CardMore.module.css'

const API_URL = 'http://localhost:3000'

export const CardMore = () => {
    const { id } = useParams()
    const [card, setCard] = useState(null)
    const [status, setStatus] = useState('loading') // loading | success | notFound | error

    useEffect(() => {
        window.scrollTo(0, 0)

        const controller = new AbortController()
        setStatus('loading')

        fetch(`${API_URL}/cards/${id}`, { signal: controller.signal })
            .then((response) => {
                if (response.status === 404) {
                    setStatus('notFound')
                    return null
                }
                if (!response.ok) throw new Error('Request failed')
                return response.json()
            })
            .then((data) => {
                if (data) {
                    setCard(data)
                    setStatus('success')
                }
            })
            .catch((error) => {
                if (error.name !== 'AbortError') setStatus('error')
            })

        return () => controller.abort()
    }, [id])

    const facts = card?.subtitle ? card.subtitle.split(' · ') : []

    return (
        <main className={classes.page}>
            <div className={classes.container}>
                <Link to='/catalog' className={classes.back}>← Назад в каталог</Link>

                {status === 'loading' && (
                    <p className={classes.loading} role='status'>Загружаем объект…</p>
                )}

                {status === 'notFound' && (
                    <EmptyState
                        icon='🔍'
                        title='Объект не найден'
                        text='Возможно, он уже продан или ссылка устарела. Посмотрите другие предложения в каталоге.'
                    />
                )}

                {status === 'error' && (
                    <EmptyState
                        icon='⚠️'
                        title='Не удалось загрузить объект'
                        text='Проверьте соединение и попробуйте обновить страницу.'
                    />
                )}

                {status === 'success' && card && (
                    <article className={classes.details}>
                        <div className={classes.gallery}>
                            {card.image ? (
                                <img className={classes.image} src={card.image} alt={card.title} />
                            ) : (
                                <div className={classes.placeholder} aria-hidden='true'>🏠</div>
                            )}
                        </div>

                        <div className={classes.info}>
                            <span className={classes.badge}>Недвижимость</span>
                            <h1 className={classes.title}>{card.title}</h1>

                            {facts.length > 0 && (
                                <ul className={classes.facts}>
                                    {facts.map((fact) => (
                                        <li key={fact}>{fact}</li>
                                    ))}
                                </ul>
                            )}

                            <strong className={classes.price}>{card.price}</strong>

                            {card.description && (
                                <p className={classes.description}>{card.description}</p>
                            )}

                            <div className={classes.actions}>
                                <a className={classes.button} href='#contacts'>Оставить заявку</a>
                                <Link className={classes.link} to='/catalog'>Смотреть другие</Link>
                            </div>
                        </div>
                    </article>
                )}
            </div>
        </main>
    )
}