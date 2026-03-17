import { FaCheck } from "react-icons/fa6";


export default function Item({id, describtion , selected , onToggleItem , onDeleteItem}) {
return (
    <li className="flex items-center justify-between mt-2 relative">
        <div>
            <label className="mr-8 ">
                <input type="checkbox"  className="absolute top-0 left-0 mr-2 opacity-0" onClick={()=> onToggleItem(id)}/>
                {selected ? <FaCheck className="absolute top-0 left-0 rounded-full h-5 w-5 cursor-pointer bg-emerald-400 text-white p-1"/>
                : <span className="absolute top-0 left-0 rounded-full h-5 w-5 cursor-pointer border border-solid border-gray-500"></span>}
            </label>
            <span className={`${selected && "line-through text-gray-400"}`}>{describtion}</span>
        </div>
        <button onClick={()=> onDeleteItem(id)} className="cursor-pointer text-gray-500">x</button>
    </li>
)
}
