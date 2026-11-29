// Здесь редактируется всё содержимое страницы.
// Вставляйте полные адреса между кавычками, например: "https://t.me/your_username".
// Пустой url: "" показывает уведомление «Ссылка скоро появится».
// После изменений сохраните файл и обновите страницу в браузере.

window.SITE_CONFIG = {
  name: "Dorofeev",
  handle: "@dorofeev",
  bio: "Здесь чуть больше меня.\nРад, что ты заглянул.",
  intro: "Соцсети, контент и немного личного.\nВыбирай, где увидимся.",

  // Необязательно: положите свои изображения в папку assets и укажите путь.
  // Например: avatar: "assets/avatar.jpg", cover: "assets/my-cover.jpg".
  avatar: "assets/my-cover.jpg",
  cover: "assets/my-cover.jpg",
  initials: "D",

  // Цвет акцента: любой CSS-цвет в кавычках.
  accent: "#bf8cf5",

  // Порядок объектов = порядок карточек. Ненужные карточки можно удалить.
  // Доступные icon: telegram, instagram, youtube, vk, tiktok, x,
  // twitch, discord, globe, mail, heart.
  // featured: true делает карточку большой и цветной.
  links: [
    {
      title: "Telegram",
      description: "Больше личного. Ближе к тебе.",
      label: "НАЧНЁМ ОТСЮДА",
      icon: "telegram",
      url: "https://t.me/vlatt_love",
      featured: true,
    },
    {
      title: "Instagram",
      description: "Моменты, которые хочется сохранить",
      label: "ФОТО И СТОРИС",
      icon: "instagram",
      url: "https://www.instagram.com/vllad.dorofeev?cnvx=MXUyMzlpb2J2eHQ5eA%3D%3D&utm_source=qr",
    }
  ],

  contact: {
    title: "Есть что обсудить?",
    description: "Идеи, предложения или просто привет.",
    label: "Написать мне",
    url: "https://t.me/givemelove1",
  },
};
