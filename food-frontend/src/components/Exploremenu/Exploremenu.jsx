import React, { useRef } from 'react'
import { categories } from '../../assets/assets'
import './Exploremenu.css'

const Exploremenu = ({category, setCategory}) => {
    const menuRef = useRef(null);
    const scrollLeft = ()=>{
        if(menuRef.current){
            menuRef.current.scrollBy({left:-200, behavior:'smooth'})
        }
    }
    const scrollRight = ()=>{
        if(menuRef.current){
            menuRef.current.scrollBy({left:200, behavior:'smooth'})
        }
    }
  return (
    <div className="explore-menu position-relative">
        <h1 className="d-flex align-items-center justify-content-between">
            Explore our menu

        <div className="d-flex">
            <i className='bi bi-arrow-left-circle scroll-icon' onClick={scrollLeft}></i>
            <i className='bi bi-arrow-right-circle scroll-icon' onClick={scrollRight}></i>
        </div>
        </h1>
        <p className=''>Explore curated list of dishes from top categories</p>
        <div className="d-flex justify-content-between  overflow-auto explore-menu-list pt-2" ref={menuRef}>
            {
                categories.map((item, index)=>{
                    return (
                        <div className='text-center explore-menu-list-item' onClick={()=> setCategory(prev => prev === item.categorie ? 'All': item.categorie)}>
                            <img src={item.icon} alt="" className={item.categorie===category?'rounded-circle active':'rounded-circle'} height={128} width={128}/>
                            <p className='mt-2 fw-bold'>{item.categorie}</p>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}

export default Exploremenu