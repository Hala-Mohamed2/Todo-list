import Title from './components/Title'
import Form from './components/Form'
import ListItems from './components/ListItems'
import { useEffect, useState } from 'react'

function App() {

  const [items , setItems] = useState(()=> {
    const savedItem = localStorage.getItem("items");
    return savedItem ? JSON.parse(savedItem) : [] ;
  });

  useEffect(()=> {
    localStorage.setItem('items' , JSON.stringify(items))
  },[items])
  const [describtion , setDescribtion] = useState('');

  const onAddItems = (item)=>{
    setItems((prevItem) => [...prevItem,item])
  }

  const handleItem = (id) =>{
    setItems((items.map((item)=> (item.id === id ? {...item, selected: !item.selected} : item))))
  } 

  const onDelete = (id) =>{
    setItems(items.filter ((item)=> item.id !== id))
  }


  return (
    <main className='bg-[#222] min-h-screen flex items-center justify-center px-4'>
      <div className='bg-white w-122 rounded-md py-6 px-4'>
        <Title/>
        <Form describtion={describtion} setDescribtion={setDescribtion} onAddItem={onAddItems}/>
        <ListItems items={items} onToggleItem={handleItem} onDeleteItem={onDelete}/>
      </div>
    </main>
  )
}

export default App
