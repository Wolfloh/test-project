import axios from 'axios'
import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

export const Select = ({
	title,
	token,
	route,
	objectField,
	field,
	result,
	setResult,
}: any) => {
	const [isLoading, setIsLoading] = useState(false)
	const [data, setData] = useState([])
	const [selectValue, setSelectValue] = useState('Выберите...')

	async function fetchData() {
		try {
			setIsLoading(true)
			const response = await axios.get<any>(
				`https://app.tablecrm.com/api/v1/${route}/?token=${token}`
			)
			setIsLoading(false)
			setData(response.data.result)
		} catch (error) {
			setData([])
			setIsLoading(false)
		}
	}
	useEffect(() => {
		if (token) {
			fetchData()
		}
	}, [token])
	return (
		<div className='mb-2 flex flex-col gap-2'>
			<div className='flex min-h-[30px] gap-2 relative'>
				{title}
				{isLoading && <div className='loader'></div>}
			</div>
			<select
				className='w-full cursor-pointer border rounded min-h-10'
				name={title}
				value={selectValue}
				onChange={e => {
					setSelectValue(e.target.value)
					setResult({ ...result, [field]: true })
				}}
			>
				<option disabled className='text-black' value='Выберите...'>
					Выберите...
				</option>
				{data?.map((i: any) => {
					return (
						<option
							className='text-black'
							key={uuidv4()}
							value={i[objectField]}
						>
							{i[objectField]}
						</option>
					)
				})}
			</select>
		</div>
	)
}
