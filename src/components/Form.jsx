

export default function Form({describtion , setDescribtion,onAddItem}) {

    const handleSubmit = (e) =>{
        e.preventDefault();
        if(!describtion){
            return alert('You must add a value')
        }
        const newItem = {
            id: Date.now(),
            describtion,
            selected:false,
        }
        onAddItem(newItem);
        setDescribtion('');
    }


return (
    <div>
        <form className="w-full py-4 flex gap-2" onSubmit={handleSubmit}>
            <input value={describtion} onChange={(e)=> setDescribtion(e.target.value)} type="text" placeholder="Enter a task" className="bg-gray-200 w-[80%] p-2 rounded-sm focus:outline-none" />
            <button className="w-[20%] bg-emerald-400 rounded-sm cursor-pointer font-bold">Add</button>
        </form>
    </div>
)
}
