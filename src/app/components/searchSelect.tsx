import axios from 'axios'
import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

interface IProp {
	token: string
	route: string
	setResult: any
	result: any
}

export const SelectSearch = ({ token, route, setResult, result }: IProp) => {
	const [isLoading, setIsLoading] = useState(false)
	const [data, setData] = useState([])
	const [filteredData, setFilteredData] = useState([])
	const [input, setInput] = useState('')
	const [isFocus, setIsFocus] = useState(false)
	const [name, setName] = useState('')

	const dropdownFirst = `${
		isFocus ? 'opacity-[1] max-h-[400px]' : 'opacity-[0] max-h-0'
	}`
	const dropdownSecond = `opacity-[1] max-h-[400px]`
	const dropdownClass = `overflow-scroll rounded top-[87px] bg-white text-black gap-2 flex flex-col transition z-[100] overflow-hidden w-full absolute ${dropdownFirst}`
	async function fetchData() {
		try {
			setIsLoading(true)
			const response = await axios.get<any>(
				`https://app.tablecrm.com/api/v1/${route}/?token=${token}`
			)
			setIsLoading(false)
			setData(response.data.result)
			setFilteredData(response.data.result)
		} catch (error) {
			setData([])
			setFilteredData([])
			setIsLoading(false)
		}
	}
	useEffect(() => {
		if (token) {
			fetchData()
		}
	}, [token])
	return (
		<div className='mb-2 transition flex relative flex-col gap-2'>
			<h3>Контрагент (поиск по телефону)</h3>
			<input
				onFocus={() => {
					setIsFocus(true)
				}}
				onBlur={() => {
					setTimeout(() => {
						setIsFocus(false)
					}, 100)
				}}
				value={input}
				onInput={(e: any) => {
					setInput(e.target.value)
					const myFilteredData = data.filter((i: any) =>
						i.phone.toLowerCase().includes(e.target.value.toLowerCase())
					)
					setFilteredData(myFilteredData)
				}}
				type='text'
				list='варианты'
				name='имя_поля'
				className='p-3 bg-white text-black rounded'
				placeholder={isLoading ? 'Загрузка...' : 'Введите номер телефона'}
			/>
			<div className={dropdownClass}>
				{filteredData?.map((i: any) => {
					return (
						<a
							className='text-black p-3 transition hover:bg-gray-300'
							key={uuidv4()}
							href='#'
							onClick={() => {
								setInput(i.phone)
								setName(i.name)
								setResult({ ...result, agent: true })
							}}
						>
							{i.phone} <span className='text-gray-600'>— {i.name}</span>
						</a>
					)
				})}
			</div>
			{name && (
				<h4>
					Выбран контрагент: <span className='bold'>{name}</span>
				</h4>
			)}
		</div>
	)
}
