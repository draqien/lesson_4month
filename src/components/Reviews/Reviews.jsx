import { useEffect, useState } from 'react'
import styles from './Reviews.module.css'

const API = 'http://localhost:3000/reviews'

export const Reviews = () => {
  const [reviews, setReviews] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(setReviews)
      .catch(() => setError('Не удалось загрузить отзывы'))
  }, [])

  const openModal = () => {
    setError('')
    setIsOpen(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const name = data.get('name').trim()
    const text = data.get('text').trim()

    if (name.length < 2 || text.length < 10) {
      setError('Имя от 2 символов, отзыв от 10 символов')
      return
    }

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, text }),
      })
      if (!res.ok) throw new Error()
      const created = await res.json()

      setReviews((prev) => [...prev, created])
      setError('')
      setIsOpen(false)
    } catch (err) {
      console.error(err)
      setError('Не удалось отправить отзыв')
    }
  }

  return (
    <section className={styles.reviews}>
      <div className={styles.reviews__section}>
        <div className={styles.reviews__header}>
          <div>
            <span className={styles.reviews__label}>Отзывы</span>
            <h2 className={styles.reviews__title}>Что говорят клиенты</h2>
          </div>
          <button type="button" className={styles.reviews__button} onClick={openModal}>
            Оставить отзыв
          </button>
        </div>

        {!isOpen && error && <p className={styles.reviews__error}>{error}</p>}

        <ul className={styles.reviews__list}>
          {reviews.map((review) => (
            <li key={review.id} className={styles.reviews__card}>
              <h3 className={styles.reviews__name}>{review.name}</h3>
              <p className={styles.reviews__text}>{review.text}</p>
            </li>
          ))}
        </ul>
      </div>

      {isOpen && (
        <div className={styles.reviews__overlay}>
          <form className={styles.reviews__modal} onSubmit={handleSubmit}>
            <label className={styles.reviews__field}>
              Имя
              <input name="name" />
            </label>
            <label className={styles.reviews__field}>
              Текст отзыва
              <textarea name="text" rows="4" />
            </label>

            {error && <p className={styles.reviews__error}>{error}</p>}

            <button type="submit" className={styles.reviews__button}>
              Отправить
            </button>
            <button
              type="button"
              className={styles.reviews__cancel}
              onClick={() => setIsOpen(false)}
            >
              Отмена
            </button>
          </form>
        </div>
      )}
    </section>
  )
}