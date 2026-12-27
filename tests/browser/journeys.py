"""Recorridos completos con la app conectada a la base local. Ver README para levantar los servicios."""
from playwright.sync_api import sync_playwright

BASE = 'http://localhost:5174/birthday-wishlist'
with sync_playwright() as p:
    b = p.chromium.launch()
    errors = []
    def page(w=390, h=844):
        g = b.new_context(viewport={'width': w, 'height': h}, locale='es-CO').new_page()
        g.on('pageerror', lambda e: errors.append(str(e)))
        return g
    ana, luis = page(), page()
    for g in (ana, luis):
        g.goto(BASE + '/'); g.get_by_role('button', name='Entrar a celebrar').click(); g.get_by_role('heading', name='Mi nuevo capítulo').wait_for()
    ana.screenshot(path='/tmp/e_movil.png', full_page=True)
    print('metas:', ana.get_by_text('Faltan').inner_text(), '|', ana.get_by_role('progressbar').get_attribute('aria-valuenow'), '%')
    def reserve(g, gift, contact):
        g.locator('article', has=g.get_by_role('heading', name=gift)).get_by_role('button').click()
        d = g.get_by_role('dialog'); d.get_by_label('Tu nombre').fill('Invitada de prueba'); d.get_by_label('Celular o correo').fill(contact)
        d.get_by_role('button', name='Apartar este regalo').click(); return d
    d = reserve(ana, 'Reloj Casio', 'mal dato'); d.get_by_role('alert').wait_for(); print('dato malo:', d.get_by_role('alert').inner_text())
    d.get_by_label('Celular o correo').fill('ana@ejemplo.test'); d.get_by_role('button', name='Apartar este regalo').click(); d.get_by_text('Regalo apartado').wait_for()
    # Luis todavía ve la página vieja
    d2 = reserve(luis, 'Reloj Casio', 'luis@ejemplo.test'); d2.get_by_text('ya no está disponible').wait_for(); print('segundo invitado rechazado')
    ana.reload(); ana.get_by_role('button', name='Entrar a celebrar').click(); ana.get_by_text('Ya apartado').wait_for(); print('persiste al recargar; visible quién:', 'Invitada' in ana.content())
    a = page(1280, 900); a.goto(BASE + '/admin'); a.get_by_role('heading', name='Panel de la lista').wait_for(); print('sin sesión redirige:', a.url)
    def login(mail, pw):
        a.get_by_label('Correo').fill(mail); a.get_by_label('Contraseña').fill(pw); a.get_by_role('button', name='Iniciar sesión').click()
    login('admin@ejemplo.test', 'otra'); a.get_by_text('no coinciden').wait_for()
    login('intruso@ejemplo.test', 'clave-de-prueba'); a.get_by_text('no administra').wait_for()
    login('admin@ejemplo.test', 'clave-de-prueba'); a.get_by_text('Invitada de prueba').wait_for(); print('visitas:', a.get_by_text('hoy').inner_text()); a.screenshot(path='/tmp/e_panel.png')
    a.get_by_role('button', name='Liberar').click(); a.get_by_role('dialog').get_by_role('button', name='Liberar').click(); a.get_by_role('button', name='Apartados, 0').wait_for()
    a.get_by_role('button', name='Marcar recibido').last.click(); a.get_by_role('button', name='Deshacer recibido').click(); a.get_by_role('button', name='Recibidos, 0').wait_for()
    a.get_by_role('link', name='Agregar regalo').click(); a.get_by_label('Nombre', exact=True).fill('Olla de prueba'); a.get_by_label('Categoría').select_option(label='Mi nuevo capítulo')
    a.get_by_label('Enlace de una foto').fill('https://ejemplo.test/foto.jpg'); a.get_by_role('button', name='Agregar', exact=True).click()
    a.get_by_role('button', name='Guardar regalo').click(); a.get_by_text('Olla de prueba').wait_for()
    a.get_by_role('link', name='Editar').first.click(); a.get_by_label('Ya reunido').fill('600000'); a.screenshot(path='/tmp/e_form.png', full_page=True); a.get_by_role('button', name='Guardar regalo').click(); a.get_by_text('$ 600.000').wait_for()
    a.get_by_role('link', name='Editar').last.click(); a.get_by_role('button', name='Eliminar regalo').click(); a.get_by_role('dialog').get_by_role('button', name='Eliminar regalo').click(); a.get_by_role('button', name='Todos, 20').wait_for()
    a.get_by_role('link', name='Datos para dinero').click(); a.get_by_role('button', name='Agregar cuenta').click()
    for l, v in [('Banco o plataforma', 'Banco de prueba'), ('Número de cuenta o celular', '000'), ('Titular', 'Prueba')]: a.get_by_label(l).fill(v)
    a.get_by_role('button', name='Guardar datos').click(); a.get_by_text('Banco de prueba').wait_for()
    a.get_by_role('link', name='Categorías').click(); f = a.get_by_role('form', name='Nueva categoría'); f.get_by_label('Nombre').fill('Tecnología'); f.get_by_role('button').click(); print('repetida:', a.get_by_role('alert').inner_text())
    a.get_by_role('link', name='Título y mensaje').click(); a.get_by_label('Mensaje de cumpleaños').fill('Hola'); a.get_by_role('button', name='Guardar textos').click(); a.get_by_text('Textos guardados').wait_for()
    ana.reload(); ana.get_by_role('button', name='Entrar a celebrar').click(); ana.get_by_role('link', name='Aportar a la meta').wait_for(); print('aportar y dinero visibles; WhatsApp:', ana.get_by_role('link', name='Compartir por WhatsApp').get_attribute('href'))
    a.goto(BASE + '/'); a.get_by_role('button', name='Entrar a celebrar').click(); a.get_by_role('heading', name='Mi nuevo capítulo').wait_for(); a.screenshot(path='/tmp/e_pc.png', full_page=True)
    a.goto(BASE + '/admin'); a.get_by_role('button', name='Cerrar sesión').click(); a.get_by_role('heading', name='Panel de la lista').wait_for()
    print('errores', errors)
