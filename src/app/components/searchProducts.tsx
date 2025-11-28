import axios from 'axios'
import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

interface IProp {
	token: string
	result: any
	setResult: any
}

export const SearchProducts = ({ token, result, setResult }: IProp) => {
	const [isLoading, setIsLoading] = useState(false)
	const [data, setData] = useState([])
	const [filteredData, setFilteredData] = useState([])
	const [input, setInput] = useState('')
	const [isFocus, setIsFocus] = useState(false)
	const [products, setProducts] = useState<any>([])
	const [counts, setCounts] = useState<any>({})

	const dropdownFirst = `${
		isFocus ? 'opacity-[1] max-h-[400px]' : 'opacity-[0] max-h-0'
	}`
	const dropdownSecond = `opacity-[1] max-h-[400px]`
	const dropdownClass = `overflow-scroll rounded top-[87px] bg-white text-black gap-2 flex flex-col transition z-[100] overflow-hidden w-full absolute ${dropdownFirst}`
	async function fetchData() {
		try {
			setIsLoading(true)
			const response = await axios.get<any>(
				`https://app.tablecrm.com/api/v1/nomenclature/?token=${token}`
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
		if (products.length) {
			setResult({ ...result, product: true })
		} else {
			setResult({ ...result, product: false })
		}
	}, [products])
	useEffect(() => {
		if (token) {
			fetchData()
		}
	}, [token])
	return (
		<div className='mb-2 transition flex relative flex-col gap-2'>
			<h3>Поиск товара</h3>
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
						i.name.toLowerCase().includes(e.target.value.toLowerCase())
					)
					setFilteredData(myFilteredData)
				}}
				type='text'
				list='варианты'
				name='имя_поля'
				className='p-3 bg-white text-black rounded'
				placeholder={isLoading ? 'Загрузка...' : 'Введите название'}
			/>
			<div className={dropdownClass}>
				{filteredData?.map((i: any) => {
					return (
						<div
							className='text-black flex items-center justify-between p-3'
							key={uuidv4()}
						>
							<div>{i.name}</div>
							<button
								onClick={() => {
									if (
										!products.find((item: any) => {
											return item.id === i.id
										})
									) {
										setProducts([...products, i])
										setCounts({ ...counts, [i.id]: 1 })
									}
								}}
								className='bg-[#1cbb00] transition hover:bg-[#0e5a00] p-3 text-white rounded cursor-pointer'
							>
								Добавить
							</button>
						</div>
					)
				})}
			</div>
			<div className='mt-[20px] flex flex-col gap-2'>
				{products?.map((item: any) => (
					<div
						className='bg-[#e2e2e2] flex items-center justify-between text-black p-3 rounded'
						key={uuidv4()}
					>
						<h3>{item.name}</h3>
						<div className='flex items-center gap-3 text-[20px]'>
							<button
								onClick={() => {
									setCounts({ ...counts, [item.id]: counts[item.id] + 1 })
								}}
								className='p-3 rounded cursor-pointer hover:bg-[#a8a8a8] bg-[#cfcfcf]'
							>
								+
							</button>
							<div className='w-[30px] text-center'>{counts[item.id]}</div>
							<button
								onClick={() => {
									if (counts[item.id] != 1) {
										setCounts({ ...counts, [item.id]: counts[item.id] - 1 })
									} else {
										const newProducts = products.filter((i: any) => {
											return i.id != item.id
										})
										setProducts(newProducts)
									}
								}}
								className='p-3 rounded cursor-pointer hover:bg-[#a8a8a8] bg-[#cfcfcf]'
							>
								-
							</button>
						</div>
					</div>
				))}
			</div>
			<div>Итого товаров: {products.length}</div>
		</div>
	)
}
