import { useState } from 'react'
import { Link } from 'react-router'
import classes from './Card.module.css'

export const Card = ({ card }) => {
    const [imageFailed, setImageFailed] = useState(false)
    const showImage = card.image && !imageFailed

    return (
        <Link
            to={`/catalog/${card.id}`}
            className={classes.link}
            aria-label={`${card.title}, подробнее`}
        >
            <article className={classes.card}>
                <div className={classes.card__cover}>
                    {showImage ? (
                        <img
                            className={classes.card__image}
                            src={card.image}
                            alt=''
                            loading='lazy'
                            onError={() => setImageFailed(true)}
                        />
                    ) : (
                        <span aria-hidden='true'>{card.icon ?? '🏠'}</span>
                    )}
                </div>
                <div className={classes.card__body}>
                    <h3>{card.title}</h3>
                    <p>{card.subtitle}</p>
                    <strong>{card.price}</strong>
                    <span className={classes.card__more} aria-hidden='true'>Подробнее →</span>
                </div>
            </article>
        </Link>
    )
}