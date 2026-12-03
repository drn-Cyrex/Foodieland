const initFieldAnimation = () => {

   const fields = document.querySelectorAll('.form-group')

   if (!fields.length) {
      return
   }

   const random = (min, max) => {
      return Math.random() * (max - min) + min
   }

   fields.forEach((field) => {

      const label = field.querySelector('label')
      const input = field.querySelector('input')

      if (!label || !input) {
         return
      }

      // Не инициализируем один field несколько раз
      if (label.dataset.animationInitialized === 'true') {
         return
      }

      label.dataset.animationInitialized = 'true'

      // Сохраняем исходный текст
      const text = label.textContent.trim()

      // Очищаем label
      label.textContent = ''

      // Создаём отдельный span для каждой буквы
      ;[...text].forEach((character) => {

         const letter = document.createElement('span')

         letter.className = 'form-group__letter'

         letter.textContent = character === ' '
            ? '\u00A0'
            : character

         label.append(letter)
      })

      const letters = [
         ...label.querySelectorAll('.form-group__letter')
      ]

      /*
       * Здесь будем хранить текущие анимации.
       */
      let animations = []

      /*
       * Здесь будем хранить случайные позиции
       * каждой буквы.
       *
       * Это важно для плавного возврата.
       */
      let letterPositions = []

      /*
       * Анимация при focus
       */
      const animateIn = () => {

         /*
          * Останавливаем предыдущие анимации.
          */
         animations.forEach((animation) => {
            animation.cancel()
         })

         animations = []

         /*
          * Очищаем старые позиции.
          */
         letterPositions = []

         /*
          * Создаём направления:
          *
          * -1 = вверх
          *  1 = вниз
          *
          * Затем перемешиваем их,
          * чтобы буквы не чередовались
          * строго вверх / вниз.
          */
         const directions = letters.map((_, index) => {
            return index % 2 === 0 ? -1 : 1
         })

         directions.sort(() => Math.random() - 0.5)

         letters.forEach((letter, index) => {

            /*
             * Горизонтальное смещение.
             *
             * Позволяем буквам выйти
             * за левую / правую границу.
             */
            const x = random(-60, 60)

            /*
             * Вертикальное смещение.
             *
             * Здесь принципиально важно:
             *
             * -45 / -20 = полностью выше
             * +20 / +45 = полностью ниже
             *
             * Поэтому буква не остаётся
             * внутри input.
             */
            const y = directions[index] === -1
               ? random(-55, -25)
               : random(25, 55)

            /*
             * Случайный поворот.
             */
            const rotation = random(-45, 45)

            /*
             * Случайная прозрачность.
             */
            const opacity = random(0.2, 0.65)

            /*
             * Небольшой случайный scale.
             */
            const scale = random(0.9, 1.1)

            /*
             * Случайная задержка.
             */
            const delay = random(0, 120)

            /*
             * Сохраняем конечное положение.
             */
            letterPositions.push({
               x,
               y,
               rotation,
               scale,
               opacity,
            })

            /*
             * Анимация буквы.
             */
            const animation = letter.animate(
               [
                  {
                     transform:
                        'translate(0, 0) rotate(0deg) scale(1)',

                     opacity: 1,
                  },

                  {
                     transform: `
                        translate(
                           ${x}px,
                           ${y}px
                        )
                        rotate(${rotation}deg)
                        scale(${scale})
                     `,

                     opacity,
                  },
               ],
               {
                  duration: random(450, 650),
                  delay,
                  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  fill: 'forwards',
               }
            )

            animations.push(animation)
         })
      }

      /*
       * Плавно возвращаем буквы
       * на исходные позиции.
       */
      const animateOut = () => {

         /*
          * Если позиции отсутствуют,
          * возвращать нечего.
          */
         if (!letterPositions.length) {
            return
         }

         /*
          * Останавливаем текущие анимации.
          */
         animations.forEach((animation) => {
            animation.cancel()
         })

         animations = []

         letters.forEach((letter, index) => {

            const position = letterPositions[index]

            if (!position) {
               return
            }

            /*
             * Возвращаем каждую букву
             * независимо от остальных.
             */
            const animation = letter.animate(
               [
                  {
                     transform: `
                        translate(
                           ${position.x}px,
                           ${position.y}px
                        )
                        rotate(${position.rotation}deg)
                        scale(${position.scale})
                     `,

                     opacity: position.opacity,
                  },

                  {
                     transform:
                        'translate(0, 0) rotate(0deg) scale(1)',

                     opacity: 1,
                  },
               ],
               {
                  duration: random(500, 700),
                  delay: random(0, 80),
                  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  fill: 'forwards',
               }
            )

            animations.push(animation)
         })
      }

      /*
       * Focus
       */
      input.addEventListener('focus', animateIn)

      /*
       * Blur
       */
      input.addEventListener('blur', () => {

         /*
          * Если ничего не ввели —
          * возвращаем label обратно.
          */
         if (input.value.trim() === '') {
            animateOut()
         }
      })
   })
}

export default initFieldAnimation