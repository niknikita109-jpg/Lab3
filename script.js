// script.js

// Задача 1: Выделение раздела при выборе пункта меню
function setupMenuHighlighting() {
    const menuLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('section[id]');
    const originalBackgrounds = new Map();

    sections.forEach(section => {
        originalBackgrounds.set(section.id, section.style.backgroundColor || '');
    });

    menuLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                sections.forEach(section => {
                    section.style.backgroundColor = originalBackgrounds.get(section.id);
                });
                targetSection.style.backgroundColor = '#e8f4f8';
            }
        });
    });
}

// Задача 2: Выделение столбцов таблицы
function setupTableColumnHighlighting() {
    const tableHeaders = document.querySelectorAll('#table th');

    tableHeaders.forEach((header, index) => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', function () {
            const rows = document.querySelectorAll('#table tbody tr');
            const isActive = this.classList.contains('active-column');

            tableHeaders.forEach(h => {
                h.classList.remove('active-column');
                h.style.boxShadow = 'none';
            });

            if (isActive) {
                rows.forEach(row => {
                    const cells = row.querySelectorAll('td, th');
                    if (cells[index]) {
                        cells[index].style.boxShadow = 'none';
                    }
                });
            } else {
                this.classList.add('active-column');
                this.style.boxShadow = '0 0 10px rgba(0, 0, 255, 0.5)';

                rows.forEach(row => {
                    const cells = row.querySelectorAll('td, th');
                    if (cells[index]) {
                        cells[index].style.boxShadow = '0 0 10px rgba(0, 0, 255, 0.3)';
                    }
                });
            }
        });
    });
}

// Задача 3: Всплывающее окно для aside
function setupAsideModal() {
    const asideElements = document.querySelectorAll('aside');

    asideElements.forEach(aside => {
        aside.style.cursor = 'pointer';
        aside.addEventListener('click', function () {
            const title = this.querySelector('.card-title')?.textContent || 'Дополнительная информация';
            const content = this.querySelector('.card-text')?.textContent || '';

            const modalHtml = `
                <div class="modal fade" id="asideModal" tabindex="-1">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title">${title}</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                            </div>
                            <div class="modal-body">
                                <p>${content}</p>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Закрыть</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            document.body.insertAdjacentHTML('beforeend', modalHtml);

            const modal = new bootstrap.Modal(document.getElementById('asideModal'));
            modal.show();

            document.getElementById('asideModal').addEventListener('hidden.bs.modal', function () {
                this.remove();
            });
        });
    });
}

// Задача 4: Обработка формы (исправленная версия)
function setupFormHandling() {
    const form = document.querySelector('form');
    if (!form) return;

    const formFields = form.querySelectorAll('input, textarea');
    const submitButton = form.querySelector('button[type="submit"]');

    // 1. Сначала удаляем существующую кнопку reset, если она есть
    const existingResetBtn = form.querySelector('button[type="reset"], input[type="reset"]');
    if (existingResetBtn) {
        existingResetBtn.remove();
    }

    // 2. Добавляем свою кастомную кнопку сброса
    const resetButtonHtml = `<button type="button" id="custom-reset-btn" class="btn btn-secondary ms-2">Сбросить</button>`;
    if (submitButton) {
        submitButton.insertAdjacentHTML('afterend', resetButtonHtml);
    }

    // 3. Сохраняем начальные значения полей при загрузке страницы
    const initialValues = new Map();
    formFields.forEach(field => {
        initialValues.set(field.id || field.name, field.value);
    });

    function changeFieldsColor(color, duration = 1000) {
        formFields.forEach(field => {
            const originalColor = field.style.backgroundColor || '';
            field.style.backgroundColor = color;

            setTimeout(() => {
                field.style.backgroundColor = originalColor;
            }, duration);
        });
    }

    // 4. Обработчик для кастомной кнопки сброса
    document.getElementById('custom-reset-btn').addEventListener('click', function () {
        if (confirm('Вы уверены, что хотите сбросить все данные формы?')) {
            // Восстанавливаем начальные значения
            formFields.forEach(field => {
                const fieldKey = field.id || field.name;
                if (initialValues.has(fieldKey)) {
                    field.value = initialValues.get(fieldKey);
                }
            });
            changeFieldsColor('#ffcccc'); // Красный
        } else {
            changeFieldsColor('#ccffcc'); // Зеленый
        }
    });

    // 5. Обработка отправки формы
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        changeFieldsColor('#cce5ff'); // Синий

        setTimeout(() => {
            alert('Данные формы были отправлены!');
        }, 1000);
    });
}

// Главная функция инициализации
function init() {
    setupMenuHighlighting();
    setupTableColumnHighlighting();
    setupAsideModal();
    setupFormHandling();
}

// Запускаем инициализацию когда DOM загружен
document.addEventListener('DOMContentLoaded', init);