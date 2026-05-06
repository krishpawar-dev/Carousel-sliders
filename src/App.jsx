import React, { useState } from "react"
import { useKeenSlider } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import "./App.css"

const ResizePlugin = (slider) => {
  const observer = new ResizeObserver(function () {
    slider.update()
  })

  slider.on("created", () => {
    observer.observe(slider.container)
  })
  slider.on("destroyed", () => {
    observer.unobserve(slider.container)
  })
}

export default () => {
  const [small, setSmall] = useState(false)
  const [sliderRef] = useKeenSlider(
    {
      initial: 0,
      slides: {
        perView: 3,
      },
    },
    [ResizePlugin]
  )

  return (
    <>
      <div className="wrapper">
        <div
          ref={sliderRef}
          className="keen-slider"
          style={{
            width: `${small ? 50 : 100}%`,
          }}
        >
          <div className="keen-slider__slide number-slide1"><img src="https://i.pinimg.com/1200x/a7/e4/5b/a7e45ba6cf81922fae813b7fcc070420.jpg" alt="" /></div>
          <div className="keen-slider__slide number-slide2"><img src="https://i.pinimg.com/736x/04/4c/8c/044c8c410a9b536c97bfee14f1705d1d.jpg" alt="" /></div>
          <div className="keen-slider__slide number-slide3"><img src="https://i.pinimg.com/1200x/dc/07/b0/dc07b0813b84002caf7482e4736cdee3.jpg" alt="" /></div>
          <div className="keen-slider__slide number-slide4"><img src="https://i.pinimg.com/1200x/64/81/fc/6481fcac6ab89984b59c7cf3ef3ca562.jpg" alt="" /></div>
          <div className="keen-slider__slide number-slide5"><img src="https://i.pinimg.com/736x/56/01/ce/5601cede432c0224b90b80f35e83a0a0.jpg" alt="" /></div>
          <div className="keen-slider__slide number-slide6"><img src="https://i.pinimg.com/736x/7e/ff/b3/7effb3149435df9a62652115a2fe9cb8.jpg" alt="" /></div>
        </div>
      </div>
      <div className="buttons">
        <button onClick={() => setSmall(!small)}>Toggle Width</button>
      </div>
    </>
  )
}
