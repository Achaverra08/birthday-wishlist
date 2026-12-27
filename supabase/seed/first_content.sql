-- Contenido inicial de Andrés. Se ejecuta una sola vez, después de las migraciones.
insert into public.wishlist_settings (title, message) values ('¡Es mi cumpleaños!', 'Soy Andrés, y este año estreno casa, metas y futuro.');

insert into public.categories (name, intro, has_own_section, position) values
  ('Mi nuevo capítulo', 'Me voy a vivir solo. Esto me ayuda a empezar.', true, 1),
  ('Tecnología', '', false, 2), ('Accesorios', '', false, 3), ('Entrenamiento', '', false, 4), ('Ropa deportiva', '', false, 5), ('Cabello', '', false, 6), ('Cuidado de la piel', '', false, 7);

with new_gifts (position, name, description, approx_price, specs, purchase_url, category, priority, savings_goal, savings_current, photo, alt) as (values
  (1, 'Apple Watch SE 3', 'Lo consigo por US$ 270 y ya empecé a ahorrar. Cualquier aporte me acerca.', null::int,
   '[{"label":"Tamaño","value":"44 mm"},{"label":"Conexión","value":"GPS + Cellular"}]'::jsonb, null, 'Tecnología', 'high', 914000, 500000,
   'https://mac-center.com/cdn/shop/files/IMG-18077685_m_jpeg_1_d36c813d-9c79-44f8-9c77-8d0b30ca9028.jpg?v=1757465919', 'Apple Watch SE 3 color medianoche'),
  (2, 'MacBook Air', 'Me sirve con chip M4 o M5. El precio y el enlace son del M5 de 13 pulgadas con 512 GB.', 6199000,
   '[{"label":"Chip","value":"M4 o M5"}]', 'https://co.tiendasishop.com/products/macbook-air-de-13-pulgadas-mdhe4e-a', 'Tecnología', 'high', null, 0,
   'https://co.tiendasishop.com/cdn/shop/files/IMG-19266113_m_jpeg_1_6a741c30-0d41-46f2-8f1e-3ddaa86c5ef8.jpg?v=1772750902', 'MacBook Air de 13 pulgadas'),
  (3, 'Airfryer IMUSA Max 5 L digital', '', 279900, '[{"label":"Capacidad","value":"5 litros"},{"label":"Color","value":"Negro"}]',
   'https://www.imusa.com.co/freidora-aire-imusa-max-5-l-digital/p', 'Mi nuevo capítulo', 'medium', null, 0, 'https://groupesebcol.vteximg.com.br/arquivos/ids/169863/5861035468-1.jpg?v=638780416482400000', 'Airfryer IMUSA negra'),
  (4, 'Reloj Casio MTP-VT03L-1B', 'Análogo, con correa de cuero negro.', 239900, '[{"label":"Color","value":"Negro"},{"label":"Correa","value":"Cuero"}]',
   'https://www.falabella.com.co/falabella-co/product/161367518/reloj-casio-para-hombre-mtp-vt03l-1b-analogo-en-cuero-negro/161367519', 'Accesorios', 'medium', null, 0,
   'https://media.falabella.com/falabellaCO/161367519_01/w=1200,h=1200,fit=pad', 'Reloj Casio negro con correa de cuero'),
  (5, 'Gorra Adidas CLIMACOOL Sport Trucker', '', 149950, '[{"label":"Color","value":"Negro"},{"label":"Referencia","value":"JE3926"}]',
   'https://www.adidas.co/gorra-climacool-sport-trucker/JE3926.html', 'Accesorios', 'medium', null, 0,
   'https://assets.adidas.com/images/c_crop,g_north,w_0.42,h_0.42/w_1000,f_auto,q_auto,e_brightness:10/caa3f99fb170492db9bf6878ea4fdd51_9366/Gorra_CLIMACOOL_Sport_Trucker_Negro_JE3926_27_model.jpg', 'Gorra Adidas negra'),
  (6, 'Mat de yoga o pilates', 'En Mercado Libre suele haber promociones. Si no, en Amazon. La foto es una referencia.', 64900, '[]', 'https://listado.mercadolibre.com.co/tapete-para-yoga-y-pilates', 'Entrenamiento', 'medium', null, 0,
   'https://media.falabella.com/sodimacCO/501004/w=1200,h=1200,fit=pad', 'Mat negro enrollado'),
  (7, 'Tenis deportivos', 'Los de la foto son unos Dropset Control de Adidas, como referencia.', null, '[{"label":"Talla","value":"40-41"},{"label":"Marcas","value":"Adidas o Nike"}]', null, 'Ropa deportiva', 'medium', null, 0,
   'https://media.falabella.com/falabellaCO/73651994_1/w=1200,h=1200,fit=pad', 'Tenis Adidas negros con franjas blancas'),
  (8, 'Tops deportivos', 'La foto es una referencia.', null, '[{"label":"Talla","value":"S"},{"label":"Marcas","value":"Leonisa, Adidas, Nike, Greenfit o Shein"}]', 'https://www.adidas.co/camiseta-sin-mangas-workout-essentials-feelready/KA3523.html', 'Ropa deportiva', 'medium', null, 0,
   'https://assets.adidas.com/images/c_crop,g_center,w_0.64,h_0.64/w_1000,f_auto,q_auto,e_brightness:10/033931cd7c494639b57497ee0ab6a4f2_9366/CAMISETA_SIN_MANGAS_WORKOUT_ESSENTIALS_FEELREADY_Negro_KA3523_000_plp_model.jpg', 'Camiseta sin mangas Adidas negra'),
  (9, 'Bottoms deportivos', 'La foto es una referencia.', null, '[{"label":"Talla","value":"S o M"},{"label":"Marcas","value":"Leonisa, Adidas, Nike, Greenfit o Shein"}]', 'https://www.adidas.co/licras-cortas-techfit-compression-training/IN5591.html', 'Ropa deportiva', 'medium', null, 0,
   'https://assets.adidas.com/images/c_crop,g_north,w_0.6,h_0.6/w_1000,f_auto,q_auto,e_brightness:10/6e35ea71a8ea4c6ea7f77b730eb54bd5_9366/Licras_cortas_TECHFIT_Compression_Training_Negro_IN5591_000_plp_model.jpg', 'Licra corta Adidas negra'),
  (10, 'Medias deportivas', 'La foto es una referencia.', null, '[{"label":"Talla de calzado","value":"40-41"},{"label":"Marcas","value":"Leonisa, Adidas, Nike, Greenfit o Shein"}]', null, 'Ropa deportiva', 'low', null, 0,
   'https://assets.adidas.com/images/w_1000,f_auto,q_auto,e_brightness:10/53288741bb4d48ae9dc419b05d131ecd_9366/Medias_Tobilleras_Performance_CLIMACOOL_Acolchadas_3_Pares_Negro_JC6446_00_plp_standard.jpg', 'Tres pares de medias Adidas negras'),
  (11, 'Banda deportiva para la cabeza', 'La de la foto es de Adidas. También me sirve una de Nike.', 64950, '[{"label":"Marcas","value":"Nike o Adidas"}]', 'https://www.adidas.co/bandana-tennis', 'Entrenamiento', 'low', null, 0,
   'https://assets.adidas.com/images/c_crop,g_south,w_0.76,h_0.76/w_1000,f_auto,q_auto,e_brightness:10/ecfce94a77a54829958baef900b39c39_9366/Banda_de_Tenis_para_la_Cabeza_Negro_HT3909_00_plp_standard.jpg', 'Banda Adidas negra para la cabeza'),
  (12, 'Crespo Flow 2 en 1 de She Is', 'Tratamiento y crema de peinar.', 28000, '[{"label":"Tamaño","value":"1200 ml"}]', 'https://surtimoscosmeticos.co/producto/tratamiento-2-en-1-crespo-flow-she-is/', 'Cabello', 'low', null, 0,
   'https://surtimoscosmeticos.co/wp-content/uploads/2026/02/tratamiento2en1crespoflowsheis.png', 'Tarro de Crespo Flow'),
  (13, 'Gel fluido Cantu para rizos', 'Es el Weightless Smooth + Hold, el ligero que viene en botella.', 44900, '[{"label":"Tamaño","value":"295 ml"},{"label":"Fijación","value":"Media"}]', 'https://www.paris-success.com/products/cantu-weightless-smooth-hold-gel-10oz', 'Cabello', 'low', null, 0,
   'https://static.thcdn.com/productimg/original/17616425-8595330377522284.jpg', 'Gel Cantu Weightless en botella'),
  (14, 'Cremas para rizos', 'La de la foto es la Weightless de Cantu, de la misma línea del gel, como referencia.', null, '[]', 'https://www.paris-success.com/products/cantu-weightless-smooth-curl-cream-10oz', 'Cabello', 'low', null, 0,
   'https://static.thcdn.com/productimg/original/17616427-2125330377764039.jpg', 'Crema para rizos Cantu Weightless'),
  (15, 'Protector solar La Roche-Posay Anthelios', 'El UV Mune 400 Control Grasa, para piel mixta a grasa.', 137900, '[{"label":"Protección","value":"SPF 50"},{"label":"Tamaño","value":"50 ml"}]',
   'https://www.farmatodo.com.co/producto/278450698-protector-solar-la-roche-posay-anthelios-uv-mune-400-control-grasa-spf50-x-50-ml', 'Cuidado de la piel', 'low', null, 0,
   'https://product-images.farmatodo.com/zAz3cLVXHTCHb38-Qjc92i4P0cdIbICqzmjC-t_WcPque-q4WnJnh4xqS6jg-vGMdZEjigCowbwD8UjmYMcTngAb0YQddelu4P8jf-HX9VudPYY45Q=s800-rw', 'Protector solar Anthelios'),
  (16, 'Cojín relajante de cuello Rambler', '', 71600, '[{"label":"Color","value":"Negro y gris"}]',
   'https://www.falabella.com.co/falabella-co/product/161798493/cojin-relajante-de-cuello-rambler/161798494', 'Accesorios', 'medium', null, 0,
   'https://media.falabella.com/falabellaCO/161798494_01/w=1200,h=1200,fit=pad', 'Cojín de cuello Rambler negro y gris')
), inserted as (
  insert into public.gifts (position, name, description, approx_price, specs, purchase_url, category_id, priority, savings_goal, savings_current)
  select g.position, g.name, g.description, g.approx_price, g.specs, g.purchase_url, c.id, g.priority::public.gift_priority, g.savings_goal, g.savings_current
  from new_gifts g join public.categories c on c.name = g.category
  returning id, position
)
insert into public.gift_photos (gift_id, url, alt, position)
select i.id, g.photo, g.alt, 1 from inserted i join new_gifts g using (position) where g.photo is not null;
