import Image from "next/image";
import { useEffect, useState } from "react";


export default function DogGallery(){
    const [ dogImages, setDogImages] = useState([]);
    const [visibleCount, setVisibleCount] = useState(dogImages.length);
    const [imgSize, setImgSize] = useState({ width: 143.5, height: 164 });
    
    useEffect(()=>{
        fetch('https://dog.ceo/api/breeds/image/random/4', {
            method: "GET"
        })
        .then(res => res.json())
        .then(data => {
            if(data.status == 'success'){
                setDogImages(data.message)
            }
        })
    }, [])

    useEffect(() => {
        function handleResize() {
          const width = window.innerWidth;
          if (width < 768) {
            // sm
            setVisibleCount(2);
            setImgSize({ width: 150, height: 120 });
          } else if (width >= 768 && width < 992) {
            // md
            setVisibleCount(3);
            setImgSize({ width: 217.33, height: 164 });
          } else if (width >= 992 && width < 1200) {
            // lg
            setVisibleCount(dogImages.length); 
            setImgSize({ width: 244, height: 107.5 });
          } else {
            // xl+
            setVisibleCount(dogImages.length);
            setImgSize({ width: 404, height: 284.5 });
          }
        }

        handleResize(); 
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [dogImages.length]);

    return (
        <div className="row m-0 ">
          {
            dogImages.slice(0, visibleCount).map((image, index)=>{
              return (
                <div className={`col-6 col-md-4 col-lg-6 mb-0`} key={index}>
                  <div className="d-flex justify-content-center m-0 mb-4 overflow-hidden rounded-4 w-100">
                    <Image src={image} height={imgSize.height} width={imgSize.width} alt={image} className="rounded-4 object-fill"></Image>
                  </div>
                </div>
              )
            })
          }
        </div>
    )
}