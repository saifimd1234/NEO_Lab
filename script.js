// ========================================
// MLMLab Admin Dashboard - Complete JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    console.log('%c🚀 MLMLab Admin Dashboard Loaded!', 'color: #3b4fb8; font-size: 16px; font-weight: bold;');
    
    // ========================================
    // SIDEBAR TOGGLE
    // ========================================
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.createElement('button');
    menuToggle.className = 'mobile-menu-toggle';
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    document.querySelector('.header-left').prepend(menuToggle);
    
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        sidebar.classList.toggle('active');
    });
    
    // Close sidebar when clicking outside
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 1024) {
            if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
    
    // ========================================
    // SUBMENU TOGGLE
    // ========================================
    const navToggles = document.querySelectorAll('.nav-toggle');
    
    navToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            
            const parentItem = this.closest('.nav-item');
            const submenu = parentItem.querySelector('.submenu');
            
            // Close other submenus
            document.querySelectorAll('.nav-item.has-submenu').forEach(item => {
                if (item !== parentItem && item.classList.contains('active')) {
                    item.classList.remove('active');
                    item.querySelector('.submenu').style.maxHeight = '0';
                }
            });
            
            // Toggle current submenu
            parentItem.classList.toggle('active');
            
            if (parentItem.classList.contains('active')) {
                submenu.style.maxHeight = submenu.scrollHeight + 'px';
            } else {
                submenu.style.maxHeight = '0';
            }
        });
    });
    
    // ========================================
    // SEARCH FUNCTIONALITY
    // ========================================
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const navItems = document.querySelectorAll('.nav-item');
            
            navItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(searchTerm) || searchTerm === '') {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
    
    // ========================================
    // CHARTS - Browser Usage
    // ========================================
    const browserCtx = document.getElementById('browserChart');
    if (browserCtx) {
        new Chart(browserCtx, {
            type: 'doughnut',
            data: {
                labels: ['Chrome', 'Firefox', 'Safari', 'Edge', 'Others'],
                datasets: [{
                    data: [65, 15, 10, 7, 3],
                    backgroundColor: [
                        '#ff6b9d',
                        '#a78bfa',
                        '#ffa755',
                        '#60a5fa',
                        '#34d399'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }
    
    // ========================================
    // CHARTS - OS Usage
    // ========================================
    const osCtx = document.getElementById('osChart');
    if (osCtx) {
        new Chart(osCtx, {
            type: 'doughnut',
            data: {
                labels: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
                datasets: [{
                    data: [70, 15, 5, 7, 3],
                    backgroundColor: [
                        '#ff6b9d',
                        '#60a5fa',
                        '#ffa755',
                        '#34d399',
                        '#a78bfa'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }
    
    // ========================================
    // CHARTS - Country Usage
    // ========================================
    const countryCtx = document.getElementById('countryChart');
    if (countryCtx) {
        new Chart(countryCtx, {
            type: 'doughnut',
            data: {
                labels: ['USA', 'India', 'UK', 'Canada', 'Others'],
                datasets: [{
                    data: [85, 5, 3, 2, 5],
                    backgroundColor: [
                        '#ff6b9d',
                        '#60a5fa',
                        '#ffa755',
                        '#34d399',
                        '#a78bfa'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }
    
    // ========================================
    // CHARTS - Deposit & Withdraw Report
    // ========================================
    const depositWithdrawCtx = document.getElementById('depositWithdrawChart');
    if (depositWithdrawCtx) {
        new Chart(depositWithdrawCtx, {
            type: 'line',
            data: {
                labels: ['Oct 8', 'Oct 10', 'Oct 12', 'Oct 14', 'Oct 16', 'Oct 18', 'Oct 20', 'Oct 22'],
                datasets: [{
                    label: 'Deposited',
                    data: [0, 0.2, 0.5, 0.3, 0.8, 1.2, 0.9, 1.5],
                    borderColor: '#34d399',
                    backgroundColor: 'rgba(52, 211, 153, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2
                }, {
                    label: 'Withdrawn',
                    data: [0, 0.1, 0.3, 0.2, 0.4, 0.6, 0.5, 0.8],
                    borderColor: '#ff6b9d',
                    backgroundColor: 'rgba(255, 107, 157, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toFixed(1);
                            }
                        }
                    }
                }
            }
        });
    }
    
    // ========================================
    // CHARTS - Transactions Report
    // ========================================
    const transactionsCtx = document.getElementById('transactionsChart');
    if (transactionsCtx) {
        new Chart(transactionsCtx, {
            type: 'line',
            data: {
                labels: ['Oct 8', 'Oct 10', 'Oct 12', 'Oct 14', 'Oct 16', 'Oct 18', 'Oct 20', 'Oct 22'],
                datasets: [{
                    label: 'Plus Transactions',
                    data: [0, 1, 2, 1.5, 3, 4, 2.5, 3.5],
                    borderColor: '#34d399',
                    backgroundColor: 'rgba(52, 211, 153, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2
                }, {
                    label: 'Minus Transactions',
                    data: [0, 0.5, 1, 0.8, 1.5, 2, 1.2, 1.8],
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toFixed(1);
                            }
                        }
                    }
                }
            }
        });
    }
    
    // ========================================
    // CARD ANIMATIONS
    // ========================================
    const cards = document.querySelectorAll('.stat-card, .info-card, .invest-card, .bv-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        observer.observe(card);
    });
    
    // ========================================
    // ACTIVE MENU HIGHLIGHTING
    // ========================================
    function setActiveMenu() {
        const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
        const navItems = document.querySelectorAll('.nav-item');
        
        navItems.forEach(item => {
            const link = item.querySelector('a');
            if (link && link.getAttribute('href') === currentPage) {
                item.classList.add('active');
                
                // Open parent submenu if exists
                const parentSubmenu = item.closest('.submenu');
                if (parentSubmenu) {
                    const parentNav = parentSubmenu.closest('.nav-item');
                    if (parentNav) {
                        parentNav.classList.add('active');
                        parentSubmenu.style.maxHeight = parentSubmenu.scrollHeight + 'px';
                    }
                }
            }
        });
    }
    
    setActiveMenu();
    
    // ========================================
    // COUNTER ANIMATION FOR STATS
    // ========================================
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value.toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // Animate stat values on page load
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(stat => {
        const finalValue = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
        if (!isNaN(finalValue)) {
            stat.textContent = '0';
            setTimeout(() => {
                animateValue(stat, 0, finalValue, 1500);
            }, 300);
        }
    });
    
    // ========================================
    // KEYBOARD SHORTCUTS
    // ========================================
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K for search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
        
        // ESC to close sidebar
        if (e.key === 'Escape') {
            sidebar.classList.remove('active');
        }
    });
    
    // ========================================
    // WINDOW RESIZE HANDLER
    // ========================================
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            if (window.innerWidth > 1024) {
                sidebar.classList.remove('active');
            }
        }, 250);
    });
    
    // ========================================
    // SMOOTH SCROLL
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(amount);
}

// Format date
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(new Date(date));
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Confirm dialog
function confirmAction(message) {
    return confirm(message);
}

// Export utility functions
window.dashboardUtils = {
    formatCurrency,
    formatDate,
    showNotification,
    confirmAction
};
