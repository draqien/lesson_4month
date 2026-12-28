import { useId, useRef, useState } from 'react'
import classes from './ModalForm.module.css'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/requests'
const REQUEST_TIMEOUT = 10_000

const NAME_MIN = 2
const NAME_MAX = 50
const EMAIL_MAX = 254
const EMAIL_LOCAL_MAX = 64
const MESSAGE_MAX = 500

const NAME_PATTERN = /^(?:\p{L}\p{M}*)+(?:[ '’-](?:\p{L}\p{M}*)+)*$/u
const EMAIL_PATTERN = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i

const TYPE_OPTIONS = [
    { value: 'flat', label: 'Квартиру' },
    { value: 'house', label: 'Дом' },
    { value: 'apartment', label: 'Апартаменты' }
]

const INITIAL_VALUES = { name: '', email: '', type: TYPE_OPTIONS[0].value, message: '' }

const normalizeName = (value) => value.normalize('NFC').trim().replace(/\s+/g, ' ')

const normalizeEmail = (value) => {
    const email = value.trim()
    const at = email.lastIndexOf('@')
    return at === -1 ? email : email.slice(0, at) + email.slice(at).toLowerCase()
}

const validators = {
    name: (value) => {
        const v = normalizeName(value)
        if (!v) return 'Укажите имя'
        if (v.length < NAME_MIN) return `Имя должно содержать минимум ${NAME_MIN} символа`
        if (v.length > NAME_MAX) return `Имя не должно быть длиннее ${NAME_MAX} символов`
        if (!NAME_PATTERN.test(v)) return 'Используйте буквы, между словами пробел, дефис или апостроф'
        return ''
    },
    email: (value) => {
        const v = value.trim()
        if (!v) return 'Укажите почту'
        if (v.length > EMAIL_MAX || v.indexOf('@') > EMAIL_LOCAL_MAX || !EMAIL_PATTERN.test(v)) {
            return 'Введите корректную почту, например example@gmail.com'
        }
        return ''
    },
    message: (value) =>
        value.trim().length > MESSAGE_MAX ? `Не более ${MESSAGE_MAX} символов` : ''
}

const validate = (values) =>
    Object.fromEntries(
        Object.entries(validators)
            .map(([field, validator]) => [field, validator(values[field])])
            .filter(([, error]) => error)
    )

const getSubmitError = (error) => {
    if (error.name === 'TimeoutError') {
        return 'Сервер не ответил вовремя. Возможно, заявка уже получена. Если мы не свяжемся с вами, отправьте её ещё раз.'
    }
    if (error.status === 429) {
        return 'Слишком много попыток. Подождите немного и отправьте снова.'
    }
    if (error.status >= 500) {
        return 'Ошибка на сервере. Попробуйте позже.'
    }
    if (error.status) {
        return 'Сервер не принял заявку. Проверьте данные и попробуйте ещё раз.'
    }
    return 'Не удалось отправить заявку. Проверьте подключение к интернету и попробуйте ещё раз.'
}

const sendRequest = async (values) => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: normalizeName(values.name),
            email: normalizeEmail(values.email),
            type: values.type,
            message: values.message.trim()
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT)
    })

    if (!response.ok) {
        const error = new Error(`Ошибка HTTP: ${response.status}`)
        error.status = response.status
        throw error
    }
}

export const ModalForm = () => {
    const [values, setValues] = useState(INITIAL_VALUES)
    const [touched, setTouched] = useState({})
    const [status, setStatus] = useState('idle')
    const [submitError, setSubmitError] = useState('')
    const sendingRef = useRef(false)
    const id = useId()

    const errors = validate(values)
    const isSending = status === 'sending'
    const messageLength = values.message.trim().length

    const getError = (field) =>
        touched[field] || field === 'message' ? errors[field] : undefined

    const handleChange = (event) => {
        const { name, value } = event.target
        setValues((prev) => ({ ...prev, [name]: value }))
        setStatus((prev) => (prev === 'sending' ? prev : 'idle'))
    }

    const handleBlur = (event) => {
        const { name, value } = event.target
        if (value) setTouched((prev) => ({ ...prev, [name]: true }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        if (sendingRef.current) return

        setTouched({ name: true, email: true, message: true })

        const firstInvalid = Object.keys(errors)[0]
        if (firstInvalid) {
            event.currentTarget.elements[firstInvalid].focus()
            return
        }

        sendingRef.current = true
        setStatus('sending')

        try {
            await sendRequest(values)
            setValues(INITIAL_VALUES)
            setTouched({})
            setStatus('success')
        } catch (error) {
            console.error(error)
            setSubmitError(getSubmitError(error))
            setStatus('error')
        } finally {
            sendingRef.current = false
        }
    }

    const fieldProps = (field) => ({
        id: `${id}-${field}`,
        name: field,
        value: values[field],
        onChange: handleChange,
        onBlur: handleBlur,
        'aria-invalid': Boolean(getError(field)),
        'aria-describedby': getError(field) ? `${id}-${field}-error` : undefined
    })

    const renderError = (field) =>
        getError(field) ? (
            <span className={classes.error} id={`${id}-${field}-error`} role='alert'>
                {getError(field)}
            </span>
        ) : null

    return (
        <form className={classes.form} onSubmit={handleSubmit} noValidate>
            <p className={classes.form__lead}>
                Расскажите, какое жильё вы ищете, и мы свяжемся с вами в течение рабочего дня.
            </p>

            <fieldset disabled={isSending} style={{ display: 'contents' }}>
                <div className={classes.form__row}>
                    <div className={classes.form__field}>
                        <label htmlFor={`${id}-name`}>
                            <span>Имя*</span>
                        </label>
                        <input
                            {...fieldProps('name')}
                            type='text'
                            placeholder='Как к вам обращаться'
                            autoComplete='name'
                            required
                        />
                        {renderError('name')}
                    </div>

                    <div className={classes.form__field}>
                        <label htmlFor={`${id}-email`}>
                            <span>Почта*</span>
                        </label>
                        <input
                            {...fieldProps('email')}
                            type='email'
                            placeholder='example@gmail.com'
                            autoComplete='email'
                            required
                        />
                        {renderError('email')}
                    </div>
                </div>

                <div className={classes.form__field}>
                    <label htmlFor={`${id}-type`}>
                        <span>Что ищете</span>
                    </label>
                    <select id={`${id}-type`} name='type' value={values.type} onChange={handleChange}>
                        {TYPE_OPTIONS.map(({ value, label }) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className={classes.form__field}>
                    <label htmlFor={`${id}-message`}>
                        <span>Комментарий</span>
                    </label>
                    <textarea
                        {...fieldProps('message')}
                        rows={3}
                        placeholder='Бюджет, район, пожелания'
                    />
                    <span className={classes.counter}>
                        {messageLength} / {MESSAGE_MAX}
                    </span>
                    {renderError('message')}
                </div>
            </fieldset>

            {status === 'success' && (
                <p className={classes.success} role='status'>
                    Спасибо! Заявка отправлена, мы скоро свяжемся с вами.
                </p>
            )}

            {status === 'error' && (
                <p className={classes.error} role='alert'>
                    {submitError}
                </p>
            )}

            <button type='submit' className={classes.form__submit} disabled={isSending}>
                {isSending ? 'Отправляем...' : 'Отправить заявку'}
            </button>

            <small className={classes.form__note}>
                Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
            </small>
        </form>
    )
}