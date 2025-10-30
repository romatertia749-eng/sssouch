import React from "react";
import ImageWithFallback from './ImageWithFallback'
import tgIcon from '../assets/tg.png'
import vkIcon from '../assets/vk.png'

const Footer = () => (
  <footer className="bg-gradient-to-b from-amber-100 via-orange-100 to-amber-200 text-gray-800 border-t border-orange-200 text-sm pt-10 pb-5">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Информация */}
        <div>
          <div className="font-bold mb-2">Информация</div>
          <ul className="space-y-1">
            <li><a href="#about" className="hover:underline">О компании</a></li>
            <li><a href="#partners" className="hover:underline">Сотрудничество</a></li>
            <li><a href="#partners" className="hover:underline">Дизайнерам</a></li>
            <li><a href="#" className="hover:underline">Реквизиты</a></li>
          </ul>
        </div>
        {/* Покупателям */}
        <div>
          <div className="font-bold mb-2">Покупателям</div>
          <ul className="space-y-1">
            <li><a href="#contact" className="hover:underline">Контакты</a></li>
            <li><a href="#delivery" className="hover:underline">Гарантия и возврат</a></li>
            <li><a href="#delivery" className="hover:underline">Доставка и оплата</a></li>
            <li><a href="#" className="hover:underline">Договор оферты</a></li>
          </ul>
        </div>
        {/* Контакты */}
        <div>
          <div className="font-bold mb-2">Контакты</div>
          <ul className="space-y-1">
            <li><a href="tel:+79991234567" className="font-bold hover:underline">+7 (999) 123-45-67</a></li>
            <li>Пн. – Вс.: с 9:00 до 21:00</li>
            <li><a href="#contact" className="hover:underline">Заказать обратный звонок</a></li>
            <li><a href="mailto:info@sssouch.ru" className="hover:underline">info@sssouch.ru</a></li>
            <li>
              <span className="block">г. Санкт-Петербург, Торжковская ул., д. 5,</span>
              <span className="block">БЦ "Оптима", офис 525</span>
            </li>
          </ul>
          <div className="flex gap-3 mt-2 items-center">
            <a href="#" title="Telegram" aria-label="Telegram" className="inline-flex">
              <ImageWithFallback src={tgIcon} alt="Telegram" className="w-6 h-6 md:w-7 md:h-7 object-contain" />
            </a>
            <a href="#" title="VK" aria-label="VK" className="inline-flex">
              <ImageWithFallback src={vkIcon} alt="VK" className="w-6 h-6 md:w-7 md:h-7 object-contain" />
            </a>
          </div>
        </div>
        {/* Полезная информация */}
        <div>
          <div className="font-bold mb-2">Полезная информация</div>
          <ul className="space-y-1">
            <li><a href="#" className="hover:underline">Блог sssouch</a></li>
            <li><a href="#reviews" className="hover:underline">Отзывы о нас</a></li>
            <li><a href="#" className="hover:underline">Оцените наш магазин</a></li>
            <li><a href="#" className="hover:underline">Политика конфиденциальности</a></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between mt-10 items-center gap-2 border-t border-orange-200 pt-4 text-gray-700">
        <div>
          2025, © sssouch
        </div>
      </div>
    </div>
  </footer>
)

export default Footer

