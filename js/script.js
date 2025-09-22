/*
======================================================
  ЕДИНЫЙ JAVASCRIPT-ФАЙЛ ДЛЯ ВСЕГО САЙТА
  Версия: Финальная, полная
======================================================
*/

document.addEventListener("DOMContentLoaded", () => {
  // --- Инициализация общих компонентов для всех страниц ---
  initMobileNav();
  updateYear();

  // --- Инициализация логики для конкретных страниц ---

  // Если на странице есть блок вопросов главной страницы (.voprosi-grid)
  if (document.querySelector(".voprosi-grid")) {
    initHomepageAccordion();
  }

  // Если на странице есть блок категорий FAQ (.faq-categories)
  if (document.querySelector(".faq-categories")) {
    initFaqPage();
  }

  // Если на странице есть карта Yandex
  // Проверяем, загружен ли API и есть ли элемент #map
  if (typeof ymaps !== "undefined" && document.getElementById("map")) {
    ymaps.ready(initMap);
  }
});

/**
 * ФУНКЦИЯ 1: Мобильная навигация
 */
function initMobileNav() {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("is-active");
    // Блокировка скролла при открытом меню
    document.body.style.overflow = navLinks.classList.contains("is-active")
      ? "hidden"
      : "";
  });

  // Закрываем меню при клике на ссылку (для одностраничной навигации)
  navLinks.addEventListener("click", (event) => {
    if (
      event.target.tagName === "A" &&
      navLinks.classList.contains("is-active")
    ) {
      navLinks.classList.remove("is-active");
      document.body.style.overflow = "";
    }
  });
}

/**
 * ФУНКЦИЯ 2: Аккордеон для ГЛАВНОЙ страницы
 */
function initHomepageAccordion() {
  const questions = document.querySelectorAll(".voprosi-vopros");

  questions.forEach((question) => {
    question.addEventListener("click", () => {
      const item = question.closest(".voprosi-item");
      const wasActive = item.classList.contains("is-active");

      // Закрываем все другие активные элементы
      document
        .querySelectorAll(".voprosi-item.is-active")
        .forEach((activeItem) => {
          activeItem.classList.remove("is-active");
        });

      // Если кликнутый элемент не был активным, то открываем его
      if (!wasActive) {
        item.classList.add("is-active");
      }
    });
  });
}

/**
 * ФУНКЦИЯ 3: Логика для страницы FAQ (с категориями и быстрыми ссылками)
 */
function initFaqPage() {
  // Инициализация категорий
  const categories = document.querySelectorAll(".category");
  const faqCategories = document.querySelectorAll(".faq-category");

  if (categories.length > 0 && faqCategories.length > 0) {
    // Показываем первую категорию по умолчанию
    faqCategories[0].style.display = "block";
    requestAnimationFrame(() => {
      faqCategories[0].style.opacity = "1";
    });

    categories.forEach((category) => {
      category.addEventListener("click", () => {
        categories.forEach((c) => c.classList.remove("active"));
        category.classList.add("active");

        const targetCategorySelector = `.faq-category[data-category="${category.dataset.category}"]`;
        const selectedCategory = document.querySelector(targetCategorySelector);

        faqCategories.forEach((fc) => {
          if (fc !== selectedCategory) {
            fc.style.opacity = "0";
            setTimeout(() => {
              fc.style.display = "none";
            }, 300);
          }
        });

        if (selectedCategory) {
          setTimeout(() => {
            selectedCategory.style.display = "block";
            requestAnimationFrame(() => {
              selectedCategory.style.opacity = "1";
            });
          }, 300);
        }
      });
    });
  }

  // Инициализация вопросов (аккордеон)
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const faqItem = question.closest(".faq-item");
      const answer = faqItem.querySelector(".faq-answer");
      const isActive = faqItem.classList.contains("active");

      // Переключаем текущий вопрос
      if (isActive) {
        faqItem.classList.remove("active");
        answer.style.maxHeight = null;
      } else {
        // Закрываем соседние открытые вопросы для аккуратности
        const parentContainer = faqItem.parentElement;
        parentContainer
          .querySelectorAll(".faq-item.active")
          .forEach((openItem) => {
            openItem.classList.remove("active");
            openItem.querySelector(".faq-answer").style.maxHeight = null;
          });

        faqItem.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // Логика для быстрых ссылок
  const quickLinks = document.querySelectorAll(".quick-links a");
  quickLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault(); // Отменяем стандартный переход по якорю

      const targetId = link.getAttribute("href").substring(1); // Получаем id цели (например, "general")
      const targetCategoryButton = document.querySelector(
        `.category[data-category="${targetId}"]`
      );
      const targetContentBlock = document.getElementById(targetId);

      // Если нашли и кнопку категории, и блок с контентом
      if (targetCategoryButton && targetContentBlock) {
        // 1. Имитируем клик по нужной вкладке-категории, чтобы она открылась
        targetCategoryButton.click();

        // 2. Плавно прокручиваем страницу к началу блока с вопросами
        // Мы делаем это с небольшой задержкой, чтобы дать категории время открыться
        setTimeout(() => {
          targetContentBlock.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 310); // Чуть больше, чем анимация затухания (300ms)
      }
    });
  });
}

/**
 * ФУНКЦИЯ 4: Инициализация Яндекс.Карты
 */
function initMap() {
  const mapElement = document.getElementById("map");
  if (!mapElement) return;

  // Координаты вашего офиса (ул. Люсиновская, 36с1)
  const officeCoords = [55.7251, 37.6216];

  const map = new ymaps.Map(mapElement, {
    center: officeCoords,
    zoom: 16,
    controls: ["zoomControl", "fullscreenControl"],
  });

  const placemark = new ymaps.Placemark(
    officeCoords,
    {
      hintContent: "Кабинет иглорефлексотерапии",
      balloonContent: `<strong>Ким Наталья Николаевна</strong><br>ул. Люсиновская, дом 36, строение 1`,
    },
    {
      preset: "islands#blueMedicalIcon",
    }
  );

  map.geoObjects.add(placemark);
  // Отключаем скролл карты по умолчанию, включаем по клику
  map.behaviors.disable("scrollZoom");
  map.events.add("click", () => {
    map.behaviors.enable("scrollZoom");
  });
}

/**
 * ФУНКЦИЯ 5: Кнопка "Записаться" (открывает WhatsApp)
 * Эта функция должна быть глобальной, чтобы ее можно было вызвать из HTML (onclick).
 */
function openAppointmentForm() {
  const phone = "79263498206"; // Ваш номер WhatsApp
  const message = "Здравствуйте, хочу записаться на приём";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

/**
 * ФУНКЦИЯ 6: Обновление года в футере
 */
function updateYear() {
  document.querySelectorAll(".auto-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
}
