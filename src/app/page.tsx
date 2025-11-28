'use client'
import axios from 'axios'
import { useState } from 'react'
import { ButtonComponent } from './components/button'
import { SearchProducts } from './components/searchProducts'
import { SelectSearch } from './components/searchSelect'
import { Select } from './components/select'

export default function Home() {
	const [token, setToken] = useState('')
	const [tokenInput, setTokenInput] = useState('')
	const [isGood, setIsGood] = useState<any>(false)
	const [show, setShow] = useState<any>(false)
	const [finalObj, setFinalObj] = useState<any>({
		agent: false,
		payboxes: false,
		organization: false,
		warehouse: false,
		type: false,
		product: false,
	})
	const [isWrongToken, setIsWrongToken] = useState(false)
	const classButton = `cursor-pointer w-[100%] text-[#fff] hover:opacity-[0.8] p-2 rounded`
	async function testToken() {
		try {
			setIsWrongToken(false)
			await axios.get(
				`https://app.tablecrm.com/api/v1/payboxes/?token=${tokenInput}`
			)
			setToken(tokenInput)
		} catch (error) {
			setToken('')
			setIsWrongToken(true)
			console.log('ошибка')
		}
	}
	const showResult = () => {
		if (show && isGood) {
			return (
				<div className='bg-[#31ab00] w-[500px] p-10 rounded fixed top-[50%] z-100 left-[50%] translate-[-50%] text-center text-[25px]'>
					✔ Продажа успешно создана
				</div>
			)
		}
		if (show && !isGood) {
			return (
				<div className='bg-red-500 w-[500px] p-10 rounded fixed top-[50%] z-100 left-[50%] translate-[-50%] text-center text-[25px]'>
					Заполните все поля
				</div>
			)
		}
	}
	const inputClass = 'border-1 p-2 w-[100%] text-black rounded bg-white'
	return (
		<div className='flex mt-[20px] justify-center  font-sans'>
			<div className='w-[400px] bg-black rounded-2xl'>
				{showResult()}
				<div className='p-4 flex flex-col gap-3'>
					<form
						onSubmit={async e => {
							e.preventDefault()
							testToken()
						}}
						className='flex flex-col gap-4'
					>
						<h3>Токен</h3>
						<input
							value={tokenInput}
							onInput={(e: any) => {
								setTokenInput(e.target.value)
							}}
							placeholder='Введите токен'
							className={inputClass}
							type='text'
						/>
						<ButtonComponent />
						{isWrongToken && <h2 className='text-red-500'>Неверный Токен</h2>}
					</form>
					<SelectSearch
						setResult={setFinalObj}
						result={finalObj}
						token={token}
						route='contragents'
					/>
					<Select
						title='Счёт поступления'
						setResult={setFinalObj}
						result={finalObj}
						field={'payboxes'}
						token={token}
						route='payboxes'
						objectField='name'
					/>
					<Select
						setResult={setFinalObj}
						result={finalObj}
						field={'organization'}
						title='Организация'
						token={token}
						route='organizations'
						objectField='full_name'
					/>
					<Select
						setResult={setFinalObj}
						result={finalObj}
						field={'warehouse'}
						title='Склад отгрузки'
						token={token}
						route='warehouses'
						objectField='name'
					/>
					<Select
						setResult={setFinalObj}
						result={finalObj}
						field={'type'}
						title='Тип цены'
						token={token}
						route='price_types'
						objectField='name'
					/>
					<SearchProducts
						setResult={setFinalObj}
						result={finalObj}
						token={token}
					/>
					<form
						onSubmit={e => {
							e.preventDefault()
							const result = Object.keys(finalObj).find((key: any) => {
								return finalObj[key] === false
							})
							if (result === undefined) {
								setIsGood(true)
							}
							if (result != undefined) {
								setIsGood(false)
							}
							setShow(true)
							const myInterval = setTimeout(() => {
								setShow(false)
							}, 1500)
						}}
						className='flex flex-col gap-3'
					>
						<button className={`${classButton} bg-blue-600`} type='submit'>
							Создать продажу
						</button>
						<button
							className={`${classButton} text-black bg-[#e8e8e8]`}
							type='submit'
						>
							Создать и провести
						</button>
					</form>
				</div>
			</div>
		</div>
	)
}
