(function () {
      "use strict";

      try {
        document.documentElement.classList.add("js-enabled");

        /* =========================================
           1. ДАННЫЕ ДЛЯ ИНТЕРАКТИВНЫХ ЭЛЕМЕНТОВ
           ========================================= */
        const mapData = {
          overview: {
            title: "Обзор карты",
            text: "Карта Dota 2 почти симметрична и делится рекой по диагонали. В углах расположены базы команд, а между ними тянутся три дороги — линии.",
            extra: "Нажимай на кнопки выше или прямо на зоны на схеме, чтобы узнать, как устроен каждый элемент поля боя."
          },
          radiant: {
            title: "База Radiant (Светлая сторона)",
            text: "Находится в левом нижнем углу карты. В её сердце стоит Древний (Ancient) Radiant — главное здание, которое команда Света должна защищать.",
            extra: "На базе также есть фонтан, где герои быстро восстанавливают здоровье и ману."
          },
          dire: {
            title: "База Dire (Тёмная сторона)",
            text: "Расположена в правом верхнем углу карты. Там находится Древний (Ancient) Dire — главная цель команды Radiant.",
            extra: "Пока вражеские башни на линии целы, добраться до Древнего напрямую невозможно."
          },
          top: {
            title: "Верхняя линия (Top)",
            text: "Огибает карту сверху и слева. Для Radiant она считается более сложной (оффлейн), а для Dire — более безопасной (лёгкой) линией.",
            extra: "На линии постоянно встречаются крипы обеих сторон."
          },
          mid: {
            title: "Центральная линия (Mid)",
            text: "Самый короткий путь между базами через центр карты. Обычно здесь сражаются два героя один на один.",
            extra: "Из-за короткого расстояния мидеры быстрее получают уровни и первыми начинают помогать остальной команде."
          },
          bot: {
            title: "Нижняя линия (Bot)",
            text: "Проходит по нижнему и правому краю карты. Для Radiant это безопасная линия для керри, а для Dire — сложная линия.",
            extra: "Контроль над этой линией важен для защиты леса и ранних башен."
          },
          towers: {
            title: "Башни (Towers)",
            text: "На каждой линии стоит по три башни у каждой стороны. Нумерация идёт от базы к центру карты: T3 — самая ближняя к своей базе, T2 — средняя, T1 — самая выдвинутая к противнику.",
            extra: "Сначала атакуют внешнюю башню T1, затем T2 и только потом T3. Сломать башню проще вместе с волной союзных крипов, которые принимают её выстрелы на себя."
          },
          jungle: {
            title: "Лесные территории (Jungle)",
            text: "Пространства между линиями, населённые нейтральными монстрами. За их убийство герои тоже получают золото и опыт.",
            extra: "Будь осторожен: в лесу легко попасть в засаду, если команда не поставила там обзор (варды)."
          }
        };

        const heroesData = {
          pudge: {
            title: "Pudge",
            meta: "Атрибут: Сила • Часто играет: Саппорт / Оффлейнер",
            desc: "Один из самых узнаваемых героев Dota 2. Его фирменный крюк притягивает цель к себе сквозь преграды и заставляет врагов постоянно бояться тумана войны.",
            extra: "Игровая идея: выжидать момент, выдёргивать ключевого противника из его команды и удерживать его, пока союзники наносят урон.",
            tip: "Совет новичку: не расстраивайся, если промахиваешься крюком — точность приходит только с практикой и пониманием движения врагов."
          },
          juggernaut: {
            title: "Juggernaut",
            meta: "Атрибут: Ловкость • Часто играет: Керри",
            desc: "Самурай в маске, который умеет и сражаться, и помогать себе лечебным тотемом. Его вращение с клинком защищает от большинства заклинаний.",
            extra: "Игровая идея: накапливать золото, безопасно передвигаться по карте и побеждать врагов серией быстрых атак ультимейта.",
            tip: "Совет новичку: держи в уме, что лечебный тотем можно разбить одним ударом, поэтому прячь его за союзниками."
          },
          cm: {
            title: "Crystal Maiden",
            meta: "Атрибут: Интеллект • Часто играет: Саппорт",
            desc: "Хрупкая, но очень полезная волшебница. Она замедляет и обездвиживает противников, а её пассивная способность помогает всей команде быстрее восстанавливать ману.",
            extra: "Игровая идея: помогать союзникам с первых минут матча, давать обзор карты и удачно применять ультимейт в командных драках.",
            tip: "Совет новичку: у героини мало здоровья, поэтому всегда держись позади более крепких союзников."
          },
          invoker: {
            title: "Invoker",
            meta: "Атрибут: Универсальный • Часто играет: Мидер",
            desc: "Знаменитый маг с огромным арсеналом заклинаний. Вместо стандартных четырёх кнопок он комбинирует три сферы (Quas, Wex, Exort), создавая разные способности.",
            extra: "Игровая идея: быстро реагировать на любую ситуацию — от невидимости и побега до мощного урона по всей карте.",
            tip: "Совет новичку: это отличный герой, чтобы познакомиться с глубиной игры, но для первых матчей лучше выбрать кого-то проще."
          }
        };

        const itemsData = {
          tango: {
            title: "Tango",
            meta: "Категория: Начальные • Активный предмет",
            desc: "Расходный предмет для начала игры. Нажми на Tango и выбери дерево рядом — герой постепенно восстановит часть здоровья.",
            extra: "В отличие от мгновенного лечения, Tango не сбивается от обычных ударов врагов.",
            tip: "Как использовать: не жди критического уровня здоровья — ешь дерево заранее, пока стоишь на линии."
          },
          salve: {
            title: "Healing Salve",
            meta: "Категория: Начальные • Активный предмет",
            desc: "Мощное зелье быстрого восстановления здоровья. Если получить урон от вражеского героя или Рошана, эффект прервётся.",
            extra: "Можно применять не только на себя, но и на союзника рядом (хотя на союзнике эффект слабее).",
            tip: "Как использовать: отойди в безопасное место за крипов или башню, прежде чем лечиться."
          },
          boots: {
            title: "Boots of Speed",
            meta: "Категория: Начальные • Выживаемость",
            desc: "Один из самых важных базовых предметов. Скорость передвижения помогает вовремя уходить от угроз, догонять врагов и быстрее добираться до драк.",
            extra: "Почти всегда позже улучшаются в более сильные сапоги (например, Power Treads).",
            tip: "Помни: покупка вторых сапог не суммирует скорость бега — одного комплекта достаточно."
          },
          blink: {
            title: "Blink Dagger",
            meta: "Категория: Активные • Мобильность",
            desc: "Позволяет мгновенно переместиться на небольшую дистанцию в указанную точку. Отлично подходит героям с внезапным оглушением или мощным ультимейтом.",
            extra: "Если вражеский герой нанёс тебе урон, кинжал ненадолго уйдёт на перезарядку и не сработает.",
            tip: "Совет: используй Blink Dagger для атаки из неожиданных мест, например из-за деревьев."
          },
          bkb: {
            title: "Black King Bar (BKB)",
            meta: "Категория: Выживаемость • Активный предмет",
            desc: "Легендарный предмет, который при активации даёт герою защиту от большинства вражеских контролей и значительно снижает магический урон.",
            extra: "Длительность эффекта постепенно уменьшается с каждым использованием до минимального значения.",
            tip: "Совет: нажимай BKB перед важным столкновением, а не когда здоровье уже почти закончилось."
          },
          aghanim: {
            title: "Aghanim's Scepter",
            meta: "Категория: Характеристики • Усиление способностей",
            desc: "Скипетр, дающий бонус ко всем характеристикам, здоровью и мане, а также уникально улучшающий героя (усиливает способность или добавляет новую).",
            extra: "Эффект различается для каждого персонажа в игре.",
            tip: "Совет: всегда читай описание улучшения именно для твоего героя — иногда скипетр лучше купить позже."
          },
          bracer: {
            title: "Bracer",
            meta: "Категория: Характеристики • Начальный",
            desc: "Доступный предмет для укрепления героя в начале игры. Добавляет характеристики, здоровье и немного урона.",
            extra: "Помогает увереннее стоять на линии против агрессивных соперников.",
            tip: "Совет: это временный предмет — в поздней стадии его можно продать, чтобы освободить место."
          },
          daedalus: {
            title: "Daedalus",
            meta: "Категория: Урон • Поздняя игра",
            desc: "Один из самых сильных предметов на физический урон. Значительно усиливает атаку и даёт шанс нанести критический удар.",
            extra: "Лучше всего работает на героях, которые быстро атакуют и уже имеют предметы на выживаемость.",
            tip: "Совет: помни, что большой урон бесполезен, если твоего героя мгновенно останавливают и побеждают."
          },
          treads: {
            title: "Power Treads",
            meta: "Категория: Характеристики • Урон • Активный",
            desc: "Популярные улучшенные сапоги со скоростью атаки. Позволяют нажатием кнопки переключать бонус между Силой, Ловкостью и Интеллектом.",
            extra: "Универсальный выбор для многих керри, мидеров и оффлейнеров.",
            tip: "Совет: для начала просто оставь их на главном атрибуте своего героя."
          }
        };

        /* =========================================
           2. НАВИГАЦИЯ, ПРОГРЕСС И МОБИЛЬНОЕ МЕНЮ
           ========================================= */
        const header = document.getElementById("site-header");
        const scrollProgress = document.getElementById("scroll-progress");
        const backToTopBtn = document.getElementById("back-to-top");
        const mobileBtn = document.getElementById("mobile-menu-btn");
        const navLinks = document.getElementById("nav-links");
        const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
        const sections = navAnchors
          .map(a => document.querySelector(a.getAttribute("href")))
          .filter(Boolean);

        function closeMobileMenu() {
          if (!navLinks || !mobileBtn) return;
          navLinks.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
          mobileBtn.setAttribute("aria-label", "Открыть меню");
        }

        if (mobileBtn && navLinks) {
          mobileBtn.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");
            mobileBtn.setAttribute("aria-expanded", String(isOpen));
            mobileBtn.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
          });
        }

        navAnchors.forEach(function (anchor) {
          anchor.addEventListener("click", function () {
            closeMobileMenu();
          });
        });

        function handleScroll() {
          const scrollY = window.scrollY || window.pageYOffset;
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;

          if (header) {
            header.classList.toggle("scrolled", scrollY > 40);
          }

          if (scrollProgress && docHeight > 0) {
            const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
            scrollProgress.style.width = pct.toFixed(2) + "%";
          }

          if (backToTopBtn) {
            backToTopBtn.classList.toggle("visible", scrollY > 450);
          }

          let activeId = "home";
          const offset = scrollY + 140;
          sections.forEach(function (sec) {
            if (sec.offsetTop <= offset) {
              activeId = sec.id;
            }
          });

          navAnchors.forEach(function (a) {
            const targetId = a.getAttribute("href").slice(1);
            a.classList.toggle("active", targetId === activeId);
          });
        }

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        if (backToTopBtn) {
          backToTopBtn.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        }

        /* =========================================
           3. АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ ПРОКРУТКЕ
           ========================================= */
        const revealEls = document.querySelectorAll(".reveal");
        if ("IntersectionObserver" in window) {
          const observer = new IntersectionObserver(
            function (entries, obs) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                  obs.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
          );
          revealEls.forEach(function (el) {
            observer.observe(el);
          });
        } else {
          revealEls.forEach(function (el) {
            el.classList.add("is-visible");
          });
        }

        /* =========================================
           4. ИНТЕРАКТИВНАЯ КАРТА
           ========================================= */
        const mapPanel = document.getElementById("map-info-panel");
        const mapButtons = document.querySelectorAll(".map-btn");
        const mapZones = document.querySelectorAll(".map-zone");

        function selectMapZone(zoneKey) {
          const info = mapData[zoneKey];
          if (!info || !mapPanel) return;

          mapButtons.forEach(function (btn) {
            btn.classList.toggle("active", btn.dataset.zone === zoneKey);
          });
          mapZones.forEach(function (zone) {
            zone.classList.toggle("active", zone.dataset.zone === zoneKey);
          });

          mapPanel.innerHTML = "";
          const h4 = document.createElement("h4");
          h4.textContent = info.title;
          const p1 = document.createElement("p");
          p1.textContent = info.text;
          const p2 = document.createElement("p");
          p2.textContent = info.extra;
          mapPanel.appendChild(h4);
          mapPanel.appendChild(p1);
          mapPanel.appendChild(p2);
        }

        mapButtons.forEach(function (btn) {
          btn.addEventListener("click", function () {
            selectMapZone(btn.dataset.zone);
          });
        });

        mapZones.forEach(function (zone) {
          zone.addEventListener("click", function () {
            selectMapZone(zone.dataset.zone);
          });
          zone.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              selectMapZone(zone.dataset.zone);
            }
          });
        });

        /* =========================================
           5. ФИЛЬТРАЦИЯ И ПОИСК ПРЕДМЕТОВ
           ========================================= */
        const filterButtons = document.querySelectorAll(".filter-btn");
        const itemCards = document.querySelectorAll(".item-card");
        const itemSearchInput = document.getElementById("item-search");
        const itemSearchClear = document.getElementById("item-search-clear");
        const itemsEmpty = document.getElementById("items-empty");
        let activeCategory = "all";

        // Приводим текст к нижнему регистру и заменяем «ё» на «е» для устойчивого поиска
        function normalizeText(str) {
          return (str || "").toLowerCase().replace(/ё/g, "е").trim();
        }

        // Текст для поиска: название + описание предмета
        function getCardSearchText(card) {
          const titleEl = card.querySelector(".item-title");
          const descEl = card.querySelector(".item-desc");
          const title = titleEl ? titleEl.textContent : "";
          const desc = descEl ? descEl.textContent : "";
          return normalizeText(title + " " + desc);
        }

        function updateClearButton() {
          if (itemSearchClear && itemSearchInput) {
            itemSearchClear.hidden = itemSearchInput.value.trim() === "";
          }
        }

        // Объединяем фильтр по категории и текстовый поиск
        function applyItemFilters() {
          const query = normalizeText(itemSearchInput ? itemSearchInput.value : "");
          let visibleCount = 0;

          itemCards.forEach(function (card) {
            const cats = (card.dataset.categories || "").split(" ");
            const matchesCategory = activeCategory === "all" || cats.includes(activeCategory);
            const matchesSearch = query === "" || getCardSearchText(card).indexOf(query) !== -1;
            const show = matchesCategory && matchesSearch;

            card.classList.toggle("hidden", !show);
            if (show) visibleCount += 1;
          });

          if (itemsEmpty) {
            itemsEmpty.hidden = visibleCount !== 0;
          }
        }

        filterButtons.forEach(function (btn) {
          btn.addEventListener("click", function () {
            activeCategory = btn.dataset.category;
            filterButtons.forEach(function (b) {
              b.classList.toggle("active", b === btn);
            });
            applyItemFilters();
          });
        });

        if (itemSearchInput) {
          itemSearchInput.addEventListener("input", function () {
            updateClearButton();
            applyItemFilters();
          });

          // Клавиша Esc внутри поля очищает запрос
          itemSearchInput.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && itemSearchInput.value !== "") {
              e.stopPropagation();
              itemSearchInput.value = "";
              updateClearButton();
              applyItemFilters();
            }
          });
        }

        if (itemSearchClear) {
          itemSearchClear.addEventListener("click", function () {
            if (!itemSearchInput) return;
            itemSearchInput.value = "";
            updateClearButton();
            applyItemFilters();
            itemSearchInput.focus();
          });
        }

        updateClearButton();

        /* =========================================
           6. МОДАЛЬНОЕ ОКНО (ГЕРОИ И ПРЕДМЕТЫ)
           ========================================= */
        const modal = document.getElementById("info-modal");
        const modalClose = document.getElementById("modal-close");
        const modalTitle = document.getElementById("modal-title");
        const modalMeta = document.getElementById("modal-meta");
        const modalBody = document.getElementById("modal-body");
        const modalTip = document.getElementById("modal-tip");
        let lastFocusedElement = null;

        function openModal(data) {
          if (!modal || !data) return;
          lastFocusedElement = document.activeElement;
          modalTitle.textContent = data.title;
          modalMeta.textContent = data.meta;
          modalBody.innerHTML = "";

          const p1 = document.createElement("p");
          p1.textContent = data.desc;
          const p2 = document.createElement("p");
          p2.textContent = data.extra;
          modalBody.appendChild(p1);
          modalBody.appendChild(p2);

          modalTip.textContent = data.tip;
          modal.classList.add("open");
          modal.setAttribute("aria-hidden", "false");
          document.body.style.overflow = "hidden";
          if (modalClose) modalClose.focus();
        }

        function closeModal() {
          if (!modal) return;
          modal.classList.remove("open");
          modal.setAttribute("aria-hidden", "true");
          document.body.style.overflow = "";
          if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
            lastFocusedElement.focus();
          }
        }

        document.querySelectorAll(".hero-card").forEach(function (card) {
          card.addEventListener("click", function () {
            openModal(heroesData[card.dataset.hero]);
          });
        });

        itemCards.forEach(function (card) {
          card.addEventListener("click", function () {
            openModal(itemsData[card.dataset.item]);
          });
        });

        if (modalClose) {
          modalClose.addEventListener("click", closeModal);
        }

        if (modal) {
          modal.addEventListener("click", function (e) {
            if (e.target === modal) closeModal();
          });
        }

        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape") {
            if (modal && modal.classList.contains("open")) {
              closeModal();
            } else {
              closeMobileMenu();
            }
          }
        });

        /* =========================================
           7. ЧЕК-ЛИСТ ПРАВИЛ (С БЕЗОПАСНЫМ LOCALSTORAGE)
           ========================================= */
        const checkboxes = document.querySelectorAll("#rules-checklist input[type='checkbox']");
        const rulesProgress = document.getElementById("rules-progress");
        const STORAGE_KEY = "dota2_beginner_rules_v1";

        function loadRules() {
          try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : {};
          } catch (_) {
            return {};
          }
        }

        function saveRules(state) {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          } catch (_) {
            // Игнорируем, если хранилище недоступно
          }
        }

        const ruleState = loadRules();

        function updateRulesUI() {
          let doneCount = 0;
          checkboxes.forEach(function (cb) {
            const key = cb.dataset.rule;
            const checked = Boolean(ruleState[key]);
            cb.checked = checked;
            const parent = cb.closest(".check-item");
            if (parent) parent.classList.toggle("done", checked);
            if (checked) doneCount += 1;
          });
          if (rulesProgress) {
            rulesProgress.textContent = "Выполнено: " + doneCount + " из " + checkboxes.length;
          }
        }

        checkboxes.forEach(function (cb) {
          cb.addEventListener("change", function () {
            ruleState[cb.dataset.rule] = cb.checked;
            saveRules(ruleState);
            updateRulesUI();
          });
        });

        updateRulesUI();

        /* =========================================
           8. АККОРДЕОН ОШИБОК
           ========================================= */
        const accordionItems = document.querySelectorAll(".accordion-item");
        accordionItems.forEach(function (item) {
          const trigger = item.querySelector(".accordion-trigger");
          if (!trigger) return;
          trigger.addEventListener("click", function () {
            const isOpen = item.classList.contains("open");
            accordionItems.forEach(function (other) {
              other.classList.remove("open");
              const t = other.querySelector(".accordion-trigger");
              if (t) t.setAttribute("aria-expanded", "false");
            });
            if (!isOpen) {
              item.classList.add("open");
              trigger.setAttribute("aria-expanded", "true");
            }
          });
        });
      } catch (err) {
        // Если произойдёт неожиданная ошибка, сайт остаётся полностью читаемым
        document.documentElement.classList.remove("js-enabled");
        if (window.console && console.error) {
          console.error("Ошибка инициализации интерфейса:", err);
        }
      }
    })();