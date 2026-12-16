window.tailwind = window.tailwind || {};
tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        background: '#050505',
                        surface: '#0a0a0a',
                        surface2: '#121212',
                        accent: {
                            purple: '#8b5cf6',
                            violet: '#6d28d9',
                            blue: '#3b82f6',
                            cyan: '#06b6d4'
                        },
                        text: {
                            primary: '#ffffff',
                            secondary: '#a3a3a3',
                            muted: '#525252'
                        }
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Space Grotesk', 'sans-serif'],
                    },
                    backgroundImage: {
                        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                    }
                }
            }
        }


const projectData = {

            'proj2': {
                title: 'Website Portofolio Pribadi',
                type: 'Proyek Pribadi',
                tech: ['HTML5', 'Tailwind CSS', 'Vanilla JS'],
                image: 'assets/personal-portfolio-vscode.webp',
                desc: 'Website portofolio pribadi yang dikembangkan menggunakan HTML, CSS, dan JavaScript. Proyek ini menampilkan profil, keahlian, dokumentasi karya, serta interaksi dengan tampilan gelap bernuansa futuristik.',
                features: ['Tampilan responsif', 'Animasi antarmuka', 'Navigasi antarbagian', 'Galeri proyek'],
                github: 'https://github.com/an0214425-stack',
                demo: '#'
            },
            'proj3': {
                title: 'Antarmuka Aplikasi Coffee Shop',
                type: 'Desain UI/UX',
                tech: ['Figma', 'Wireframing', 'Prototyping'],
                image: 'assets/coffee-shop-app-interface.webp',
                desc: 'Rancangan antarmuka aplikasi pemesanan makanan dan minuman melalui Figma. Dokumentasi ini menampilkan alur pengguna mulai dari masuk aplikasi, memilih menu, melihat detail pesanan, hingga proses pembayaran.',
                features: ['Halaman masuk aplikasi', 'Daftar dan detail menu', 'Keranjang dan checkout', 'Pilihan metode pembayaran'],
                github: 'https://github.com/an0214425-stack',
                demo: '#' 
            },
            'proj4': {
                title: 'Sistem Manajemen Basis Data Perpustakaan',
                type: 'Proyek Akademik',
                tech: ['MySQL', 'SQL', 'Database Design'],
                image: 'assets/database-management-system.webp',
                desc: 'Dokumentasi basis data perpustakaan_kampus yang dikelola menggunakan phpMyAdmin. Basis data ini memiliki tabel anggota, buku, detail_peminjaman, kategori, peminjaman, pengembalian, dan petugas.',
                features: ['Pengelolaan tabel basis data', 'Data anggota dan buku', 'Data peminjaman dan pengembalian', 'Pengelolaan kategori dan petugas'],
                github: 'https://github.com/an0214425-stack',
                demo: '#'
            }
        };

document.addEventListener('DOMContentLoaded', () => {
            
            // 1. Loading Screen
            setTimeout(() => {
                const loader = document.getElementById('loader');
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    // Trigger initial reveals after load
                    reveal();
                }, 600);
            }, 1500);

            // 2. Custom Cursor
            const cursorDot = document.querySelector('.cursor-dot');
            const cursorOutline = document.querySelector('.cursor-outline');
            const hoverTargets = document.querySelectorAll('.hover-target, a, button');

            // Only activate custom cursor on desktop
            if (window.matchMedia("(min-width: 768px)").matches) {
                window.addEventListener('mousemove', (e) => {
                    const posX = e.clientX;
                    const posY = e.clientY;
                    
                    cursorDot.style.left = `${posX}px`;
                    cursorDot.style.top = `${posY}px`;
                    
                    // Add slight delay to outline
                    cursorOutline.animate({
                        left: `${posX}px`,
                        top: `${posY}px`
                    }, { duration: 150, fill: "forwards" });
                });

                hoverTargets.forEach(target => {
                    target.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
                    target.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
                });
            }

            // 3. Mobile Menu Toggle
            const mobileBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            const mobileLinks = document.querySelectorAll('.mobile-link');

            mobileBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
                mobileMenu.classList.toggle('flex');
            });

            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('flex');
                });
            });

            // 4. Navbar Scroll Effect
            const navbar = document.getElementById('navbar');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('bg-background/80', 'backdrop-blur-lg', 'border-white/10');
                    navbar.classList.remove('py-4', 'border-transparent');
                    navbar.classList.add('py-2');
                } else {
                    navbar.classList.remove('bg-background/80', 'backdrop-blur-lg', 'border-white/10', 'py-2');
                    navbar.classList.add('py-4', 'border-transparent');
                }
            });

            // 5. Typing Animation
            const words = ["Mahasiswa Teknik Informatika", "Pengembang Web Pemula", "Pembelajar UI/UX", "Peminat Teknologi"];
            let i = 0;
            let timer;
            const typingText = document.getElementById('typing-text');

            function typingEffect() {
                let word = words[i].split("");
                let loopTyping = function() {
                    if (word.length > 0) {
                        typingText.innerHTML += word.shift();
                    } else {
                        setTimeout(deletingEffect, 2000);
                        return false;
                    }
                    timer = setTimeout(loopTyping, 100);
                };
                loopTyping();
            }

            function deletingEffect() {
                let word = words[i].split("");
                let loopDeleting = function() {
                    if (word.length > 0) {
                        word.pop();
                        typingText.innerHTML = word.join("");
                    } else {
                        if (words.length > (i + 1)) { i++; } else { i = 0; }
                        setTimeout(typingEffect, 500);
                        return false;
                    }
                    timer = setTimeout(loopDeleting, 50);
                };
                loopDeleting();
            }
            setTimeout(typingEffect, 2000);

            // 6. Scroll Reveal Logic
            function reveal() {
                var reveals = document.querySelectorAll(".reveal:not(.active)");
                for (var i = 0; i < reveals.length; i++) {
                    var windowHeight = window.innerHeight;
                    var elementTop = reveals[i].getBoundingClientRect().top;
                    var elementVisible = 100;
                    if (elementTop < windowHeight - elementVisible) {
                        reveals[i].classList.add("active");
                    }
                }
            }
            window.addEventListener("scroll", reveal);

            // 7. Project Filtering
            const filterBtns = document.querySelectorAll('.filter-btn');
            const projectCards = document.querySelectorAll('.project-card');

            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Reset active state
                    filterBtns.forEach(b => {
                        b.classList.remove('active', 'bg-accent-purple/10', 'border-accent-purple', 'text-white');
                        b.classList.add('border-white/10', 'text-text-secondary');
                    });
                    
                    // Set active state on clicked
                    btn.classList.add('active', 'bg-accent-purple/10', 'border-accent-purple', 'text-white');
                    btn.classList.remove('border-white/10', 'text-text-secondary');

                    const filter = btn.getAttribute('data-filter');

                    projectCards.forEach(card => {
                        card.style.display = 'none';
                        setTimeout(() => {
                            if (filter === 'all' || card.getAttribute('data-category').includes(filter)) {
                                card.style.display = 'block';
                                // slight re-trigger of animation
                                card.classList.remove('active');
                                setTimeout(()=> card.classList.add('active'), 50);
                            }
                        }, 300); // Wait for fade out
                    });
                });
            });

            // 8. Particle Canvas Background (Lightweight)
            const canvas = document.getElementById('particle-canvas');
            const ctx = canvas.getContext('2d');
            let width, height, particles = [];

            function initCanvas() {
                width = canvas.width = window.innerWidth;
                height = canvas.height = window.innerHeight;
                particles = [];
                const particleCount = window.innerWidth < 768 ? 20 : 50; // Less on mobile
                for (let i = 0; i < particleCount; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.5,
                        vy: (Math.random() - 0.5) * 0.5,
                        size: Math.random() * 2
                    });
                }
            }

            function drawParticles() {
                ctx.clearRect(0, 0, width, height);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
                
                // Draw particles
                particles.forEach(p => {
                    p.x += p.vx;
                    p.y += p.vy;
                    
                    if (p.x < 0 || p.x > width) p.vx *= -1;
                    if (p.y < 0 || p.y > height) p.vy *= -1;

                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                });

                requestAnimationFrame(drawParticles);
            }
            
            // Respect reduced motion
            const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
            if (!mediaQuery.matches) {
                initCanvas();
                drawParticles();
                window.addEventListener('resize', initCanvas);
            }
        });

        // 9. Modal Logic (Global functions)
        const modal = document.getElementById('project-modal');
        const modalBody = document.getElementById('modal-body');

        window.openProjectModal = function(id) {
            const data = projectData[id];
            if(!data) return;

            let techHtml = data.tech.map(t => `<span class="bg-surface2 px-3 py-1 rounded-full text-xs font-mono border border-white/5">${t}</span>`).join('');
            let featuresHtml = data.features.map(f => `<li class="flex items-start gap-2"><i class="fas fa-check text-accent-cyan mt-1 text-xs"></i><span>${f}</span></li>`).join('');

            modalBody.innerHTML = `
                <div class="h-64 md:h-80 w-full relative">
                    <img src="${data.image}" alt="${data.title}" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-gradient-to-t from-surface to-transparent"></div>
                </div>
                <div class="p-8">
                    <p class="text-accent-purple font-mono text-sm mb-2">${data.type}</p>
                    <h2 class="text-3xl font-display font-bold mb-4">${data.title}</h2>
                    
                    <div class="flex flex-wrap gap-2 mb-6">
                        ${techHtml}
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        <div class="md:col-span-2 space-y-4 text-text-secondary">
                            <h3 class="text-white font-bold mb-2 border-b border-white/10 pb-2">Penjelasan Proyek</h3>
                            <p>${data.desc}</p>
                        </div>
                        <div>
                            <h3 class="text-white font-bold mb-2 border-b border-white/10 pb-2">Fitur Utama</h3>
                            <ul class="space-y-2 text-sm text-text-secondary">
                                ${featuresHtml}
                            </ul>
                        </div>
                    </div>

                    <div class="flex gap-4 pt-4 border-t border-white/10">
                        <a href="${data.github}" target="_blank" class="px-6 py-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2 text-sm hover-target">
                            <i class="fab fa-github text-lg"></i> Profil GitHub
                        </a>
                        ${data.demo && data.demo !== '#' ? `<a href="${data.demo}" target="_blank" rel="noopener" class="px-6 py-2 glass-panel border border-white/20 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors flex items-center gap-2 text-sm hover-target"><i class="fas fa-external-link-alt"></i> Lihat Demo</a>` : ""}
                    </div>
                </div>
            `;
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }

        window.closeModal = function() {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Close modal on outside click or ESC
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
        });

        // 10. Pengiriman pesan melalui aplikasi email pengguna
        window.handleFormSubmit = function() {
            const form = document.getElementById('contact-form');
            const data = new FormData(form);
            const nama = data.get('nama');
            const email = data.get('email');
            const subjek = data.get('subjek');
            const pesan = data.get('pesan');
            const body = `Nama: ${nama}\nEmail: ${email}\n\n${pesan}`;
            const mailto = `mailto:an0214425@gmail.com?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailto;
            const msg = document.getElementById('form-msg');
            msg.textContent = 'Aplikasi email akan dibuka untuk mengirim pesan Anda.';
            msg.classList.remove('hidden', 'text-red-500');
            msg.classList.add('text-green-500');
        }
