import classes from './InfoBlock.module.css'
import { EmptyState, Card, Loader } from '../index.js'
import { useState, useEffect } from 'react'

const API = 'http://localhost:3000/cards'

export const InfoBlock = () => {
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
            <div className={classes.info_block__grid}>
                {cards.map((card) => (
                    <Card card={card} key={card.id} />
                ))}
            </div>
        )
    }

    return (
        <div className={classes.info_block}>
            <section className={classes.info_block__section} id='catalog'>
                <span className={classes.info_block__label}>Каталог</span>
                <h2 className={classes.info_block__title}>Популярные предложения</h2>

                {renderCatalog()}
            </section>

            <section className={classes.info_block__section} id='services'>
                <span className={classes.info_block__label}>Услуги</span>
                <h2 className={classes.info_block__title}>Берём заботы на себя</h2>

                <ol className={`${classes.info_block__grid} ${classes.info_block__services}`}>
                    <li>
                        <h3>Подбор жилья</h3>
                        <p>Находим варианты под ваш бюджет, район и образ жизни.</p>
                    </li>
                    <li>
                        <h3>Проверка документов</h3>
                        <p>Изучаем историю объекта и права собственника до сделки.</p>
                    </li>
                    <li>
                        <h3>Сопровождение сделки</h3>
                        <p>Помогаем с договором, расчётами и передачей ключей.</p>
                    </li>
                </ol>
            </section>

            <section className={classes.info_block__section} id='about'>
                <div className={classes.info_block__about}>
                    <div>
                        <h2 className={classes.info_block__title}>О нас</h2>
                        <p>
                            «Уютный дом» помогает покупать и продавать жильё спокойно:
                            честно рассказываем о плюсах и минусах каждого объекта
                            и остаёмся на связи после сделки.
                        </p>
                    </div>
                    <a className={classes.info_block__button} href='#contacts'>Получить консультацию</a>
                </div>
            </section>
        </div>
    )
}