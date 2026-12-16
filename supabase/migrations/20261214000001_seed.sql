-- Indibeds seed — run AFTER 20261214000000_init.sql
-- Supabase → SQL Editor → paste → Run.

insert into public.categories (
  id, name, slug, parent_id, description, image, hover_image, eyebrow, blurb, lede, sort_order, published, created_at, updated_at
) values (
  'solid-bedsheets', 'Solid Bedsheets', 'solid-bedsheets', null,
  'Plain colours for everyday beds.', '/collections/bedsheets.jpg', '/collections/satin.jpg',
  'Calm grounds', 'Plain colours for everyday beds', 'Solid cotton, satin, linen, microfiber, and flannel sets — one flat sheet and two pillow covers in quiet colourways.',
  3, true,
  '2026-01-01T00:00:00.000Z'::timestamptz,
  now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  parent_id = excluded.parent_id,
  description = excluded.description,
  image = excluded.image,
  hover_image = excluded.hover_image,
  eyebrow = excluded.eyebrow,
  blurb = excluded.blurb,
  lede = excluded.lede,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.categories (
  id, name, slug, parent_id, description, image, hover_image, eyebrow, blurb, lede, sort_order, published, created_at, updated_at
) values (
  'ethnic-bedsheets', 'Ethnic Bedsheets', 'ethnic-bedsheets', null,
  'Floral, maroon, and wedding-ready sets.', '/collections/wedding.jpg', '/varieties/kalakriti.jpg',
  'Ceremony & tradition', 'Floral, maroon, and wedding-ready sets', 'Ethnic and ceremony bedsheets with richer colour — florals, maroon and gold, ivory, and blush for festive and wedding rooms.',
  6, true,
  '2026-01-01T00:00:00.000Z'::timestamptz,
  now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  parent_id = excluded.parent_id,
  description = excluded.description,
  image = excluded.image,
  hover_image = excluded.hover_image,
  eyebrow = excluded.eyebrow,
  blurb = excluded.blurb,
  lede = excluded.lede,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.categories (
  id, name, slug, parent_id, description, image, hover_image, eyebrow, blurb, lede, sort_order, published, created_at, updated_at
) values (
  'trendy-prints', 'Trendy Prints', 'trendy-prints', null,
  'Stripes, stars, and playful prints.', '/collections/bestsellers.jpg', '/varieties/milky-white.jpg',
  'Pattern first', 'Stripes, stars, and playful prints', 'Printed sheets and covers with clear pattern — verandah stripes, stars, checks, and nursery-friendly grounds.',
  8, true,
  '2026-01-01T00:00:00.000Z'::timestamptz,
  now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  parent_id = excluded.parent_id,
  description = excluded.description,
  image = excluded.image,
  hover_image = excluded.hover_image,
  eyebrow = excluded.eyebrow,
  blurb = excluded.blurb,
  lede = excluded.lede,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.categories (
  id, name, slug, parent_id, description, image, hover_image, eyebrow, blurb, lede, sort_order, published, created_at, updated_at
) values (
  'single-dohars', 'Single Bed Dohars', 'single-dohars', null,
  'Single-size light quilts.', '/collections/dohars.jpg', '/varieties/divine-casa-dohar.jpg',
  'Light AC layer', 'Single-size light quilts', 'Single bed dohars for AC nights and lighter rooms — warmer than a sheet, lighter than a comforter.',
  1, true,
  '2026-01-01T00:00:00.000Z'::timestamptz,
  now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  parent_id = excluded.parent_id,
  description = excluded.description,
  image = excluded.image,
  hover_image = excluded.hover_image,
  eyebrow = excluded.eyebrow,
  blurb = excluded.blurb,
  lede = excluded.lede,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.categories (
  id, name, slug, parent_id, description, image, hover_image, eyebrow, blurb, lede, sort_order, published, created_at, updated_at
) values (
  'double-dohars', 'Double Bed Dohars', 'double-dohars', null,
  'Double and larger dohars.', '/collections/dohars.jpg', '/collections/bedcovers.jpg',
  'Shared beds', 'Double and larger dohars', 'Double bed dohars and quilted winter weights for the main bed — print or plain, sized for shared sleep.',
  5, true,
  '2026-01-01T00:00:00.000Z'::timestamptz,
  now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  parent_id = excluded.parent_id,
  description = excluded.description,
  image = excluded.image,
  hover_image = excluded.hover_image,
  eyebrow = excluded.eyebrow,
  blurb = excluded.blurb,
  lede = excluded.lede,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.categories (
  id, name, slug, parent_id, description, image, hover_image, eyebrow, blurb, lede, sort_order, published, created_at, updated_at
) values (
  'bedspreads', 'Bedspreads', 'bedspreads', null,
  'Covers that stay on view.', '/collections/bedcovers.jpg', '/varieties/saffron.jpg',
  'The day layer', 'Covers that stay on view', 'Bedspreads and bedcovers for the dressed day bed — block print, satin quilt, linen coverlet, and easy microfiber.',
  7, true,
  '2026-01-01T00:00:00.000Z'::timestamptz,
  now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  parent_id = excluded.parent_id,
  description = excluded.description,
  image = excluded.image,
  hover_image = excluded.hover_image,
  eyebrow = excluded.eyebrow,
  blurb = excluded.blurb,
  lede = excluded.lede,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.categories (
  id, name, slug, parent_id, description, image, hover_image, eyebrow, blurb, lede, sort_order, published, created_at, updated_at
) values (
  'pillows-cushions', 'Pillows & Cushions', 'pillows-cushions', null,
  'Pillow covers and soft finish.', '/collections/pillows.jpg', '/collections/cushions.jpg',
  'Finish the bed', 'Pillow covers and soft finish', 'Pillow cover pairs in cotton, satin, and print — the finishing pieces once the sheet is set, ready for the bed or a guest cushion.',
  2, true,
  '2026-01-01T00:00:00.000Z'::timestamptz,
  now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  parent_id = excluded.parent_id,
  description = excluded.description,
  image = excluded.image,
  hover_image = excluded.hover_image,
  eyebrow = excluded.eyebrow,
  blurb = excluded.blurb,
  lede = excluded.lede,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.categories (
  id, name, slug, parent_id, description, image, hover_image, eyebrow, blurb, lede, sort_order, published, created_at, updated_at
) values (
  'cushion-covers', 'Cushion Covers', 'cushion-covers', null,
  'Square and lumbar covers.', '/collections/cushions.jpg', '/collections/living.jpg',
  'Sofa colour', 'Square and lumbar covers', 'Cushion covers for the living room and ceremony sofa — square and lumbar shapes in house colours. Covers only; pads are sold separately.',
  4, true,
  '2026-01-01T00:00:00.000Z'::timestamptz,
  now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  parent_id = excluded.parent_id,
  description = excluded.description,
  image = excluded.image,
  hover_image = excluded.hover_image,
  eyebrow = excluded.eyebrow,
  blurb = excluded.blurb,
  lede = excluded.lede,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.categories (
  id, name, slug, parent_id, description, image, hover_image, eyebrow, blurb, lede, sort_order, published, created_at, updated_at
) values (
  'comforters', 'Comforters', 'comforters', null,
  'All-season to winter loft.', '/collections/comforters.jpg', '/collections/studio.jpg',
  'The warm layer', 'All-season to winter loft', 'Comforters from all-season weight to heavy winter loft — choose by how cold the room actually gets.',
  9, true,
  '2026-01-01T00:00:00.000Z'::timestamptz,
  now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  parent_id = excluded.parent_id,
  description = excluded.description,
  image = excluded.image,
  hover_image = excluded.hover_image,
  eyebrow = excluded.eyebrow,
  blurb = excluded.blurb,
  lede = excluded.lede,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'cotton-percale', 'Everyday Cotton Percale', 'cotton-percale', 'solid-bedsheets',
  'cotton', '', 1499, 2100,
  '/collections/bedsheets.jpg', ARRAY['/collections/bedsheets.jpg'],
  '', 'A cool, matte cotton for the bed you actually sleep in.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'hotel-satin', 'Hotel Satin Sheen', 'hotel-satin', 'solid-bedsheets',
  'cotton', '', 1899, 2650,
  '/varieties/milky-white.jpg', ARRAY['/varieties/milky-white.jpg'],
  '', 'A smooth satin with a soft hotel shine.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'washed-linen', 'Washed Linen Sheet', 'washed-linen', 'solid-bedsheets',
  'cotton', '', 2299, 3200,
  '/collections/pillows.jpg', ARRAY['/collections/pillows.jpg'],
  '', 'Airy linen with the crease left in.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'easy-micro', 'Easy Microfiber Set', 'easy-micro', 'solid-bedsheets',
  'cotton', '', 999, 1400,
  '/collections/bedsheets.jpg', ARRAY['/collections/bedsheets.jpg'],
  '', 'A light, easy set for a bed that is changed often.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'winter-flannel', 'Winter Flannel Sheet', 'winter-flannel', 'solid-bedsheets',
  'cotton', '', 1799, 2500,
  '/varieties/milky-white.jpg', ARRAY['/varieties/milky-white.jpg'],
  '', 'Brushed flannel for the months when cotton feels thin.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'little-star', 'Little Star Sheet', 'little-star', 'trendy-prints',
  'cotton', '', 1299, 1800,
  '/collections/satin.jpg', ARRAY['/collections/satin.jpg'],
  '', 'A star-printed sheet for a child’s bed.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'verandah-stripe', 'Verandah Stripe Cotton', 'verandah-stripe', 'trendy-prints',
  'cotton', '', 1599, 2250,
  '/varieties/saffron.jpg', ARRAY['/varieties/saffron.jpg'],
  '', 'Cotton with a clear stripe, like a shaded verandah.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'evening-floral', 'Evening Floral Satin', 'evening-floral', 'ethnic-bedsheets',
  'cotton', '', 2099, 2950,
  '/collections/satin.jpg', ARRAY['/collections/satin.jpg'],
  '', 'Satin with a small floral, for a bed that can take pattern.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'block-cover', 'Block Garden Cover', 'block-cover', 'bedspreads',
  'cotton', '', 1699, 2400,
  '/collections/pillows.jpg', ARRAY['/collections/pillows.jpg'],
  '', 'A cotton bedcover with a block-printed garden.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'quilt-satin-cover', 'Quilted Satin Cover', 'quilt-satin-cover', 'bedspreads',
  'cotton', '', 2199, 3100,
  '/collections/bedcovers.jpg', ARRAY['/collections/bedcovers.jpg'],
  '', 'Satin with a quilted channel, for a smoother day-bed.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'linen-coverlet', 'Linen Coverlet', 'linen-coverlet', 'bedspreads',
  'cotton', '', 2499, 3500,
  '/varieties/saffron.jpg', ARRAY['/varieties/saffron.jpg'],
  '', 'A washed linen coverlet with almost no decoration.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'micro-cover', 'Reversible Micro Cover', 'micro-cover', 'bedspreads',
  'cotton', '', 1399, 1950,
  '/varieties/milky-white.jpg', ARRAY['/varieties/milky-white.jpg'],
  '', 'A light microfiber cover with two easy colours in the set.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'flannel-cover', 'Flannel Bedcover', 'flannel-cover', 'bedspreads',
  'cotton', '', 1999, 2800,
  '/collections/bedcovers.jpg', ARRAY['/collections/bedcovers.jpg'],
  '', 'A brushed cover for cold rooms and winter guests.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'maroon-shaadi', 'Maroon & Gold Shaadi Set', 'maroon-shaadi', 'ethnic-bedsheets',
  'cotton', '', 3499, 4900,
  '/collections/wedding.jpg', ARRAY['/collections/wedding.jpg'],
  '', 'Deep maroon satin with a gold paisley, for the wedding bed.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'blush-bridal', 'Blush Bridal Cotton', 'blush-bridal', 'ethnic-bedsheets',
  'cotton', '', 2899, 4050,
  '/varieties/saffron.jpg', ARRAY['/varieties/saffron.jpg'],
  '', 'A softer wedding bed in blush cotton and a small floral.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'ivory-ceremony', 'Ivory Ceremony Linen', 'ivory-ceremony', 'ethnic-bedsheets',
  'cotton', '', 3999, 5600,
  '/collections/wedding.jpg', ARRAY['/collections/wedding.jpg'],
  '', 'Ivory linen for a ceremony that wants texture, not shine.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'pastel-couple', 'Pastel Couple Set', 'pastel-couple', 'ethnic-bedsheets',
  'cotton', '', 2499, 3500,
  '/collections/cushions.jpg', ARRAY['/collections/cushions.jpg'],
  '', 'A pastel set for a couple’s room and a smaller celebration.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'summer-dohar', 'Summer Cotton Dohar', 'summer-dohar', 'single-dohars',
  'cotton', '', 1499, 2100,
  '/collections/dohars.jpg', ARRAY['/collections/dohars.jpg'],
  '', 'The light cotton quilt you actually use under the AC.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'ac-dohar', 'Light AC Dohar', 'ac-dohar', 'single-dohars',
  'cotton', '', 1199, 1700,
  '/varieties/saffron.jpg', ARRAY['/varieties/saffron.jpg'],
  '', 'A thinner dohar for strong air-conditioning.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'courtyard-dohar', 'Courtyard Print Dohar', 'courtyard-dohar', 'double-dohars',
  'cotton', '', 1649, 2300,
  '/collections/dohars.jpg', ARRAY['/collections/dohars.jpg'],
  '', 'A cotton dohar with an ikat-like courtyard print.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'winter-dohar', 'Quilted Winter Dohar', 'winter-dohar', 'double-dohars',
  'cotton', '', 1899, 2650,
  '/collections/wedding.jpg', ARRAY['/collections/wedding.jpg'],
  '', 'A quilted, brushed dohar for real cold.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'all-season', 'All-season Comforter', 'all-season', 'comforters',
  'cotton', '', 2199, 3100,
  '/collections/pillows.jpg', ARRAY['/collections/pillows.jpg'],
  '', 'The comforter that can stay on the bed for most of the year.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'hotel-weight', 'Hotel Weight Comforter', 'hotel-weight', 'comforters',
  'cotton', '', 2799, 3900,
  '/collections/satin.jpg', ARRAY['/collections/satin.jpg'],
  '', 'A cotton-shell comforter with the weight of a hotel bed.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'heavy-winter', 'Heavy Winter Comforter', 'heavy-winter', 'comforters',
  'cotton', '', 3299, 4600,
  '/collections/pillows.jpg', ARRAY['/collections/pillows.jpg'],
  '', 'The heavy one, for cold rooms and hill winters.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'satin-box', 'Satin Box Comforter', 'satin-box', 'comforters',
  'cotton', '', 3599, 5050,
  '/collections/satin.jpg', ARRAY['/collections/satin.jpg'],
  '', 'A box-quilted satin comforter for a formal bed.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'cotton-pillow', 'Cotton Pillow Cover Pair', 'cotton-pillow', 'pillows-cushions',
  'cotton', '', 549, 750,
  '/collections/pillows.jpg', ARRAY['/collections/pillows.jpg'],
  '', 'Two cotton covers for the pillows you already own.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'satin-pillow', 'Satin Pillow Cover Pair', 'satin-pillow', 'pillows-cushions',
  'cotton', '', 749, 1050,
  '/varieties/saffron.jpg', ARRAY['/varieties/saffron.jpg'],
  '', 'Two satin covers when the bed should match a sheen sheet.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'star-pillow', 'Star Pillow Cover Pair', 'star-pillow', 'pillows-cushions',
  'cotton', '', 599, 850,
  '/collections/pillows.jpg', ARRAY['/collections/pillows.jpg'],
  '', 'Star covers to match the Little Star sheet.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'square-cushion', 'Square Cushion Cover', 'square-cushion', 'cushion-covers',
  'cotton', '', 499, 700,
  '/collections/satin.jpg', ARRAY['/collections/satin.jpg'],
  '', 'One square cotton cover with an ikat-like mark.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'ceremony-lumbar', 'Ceremony Lumbar Cushion', 'ceremony-lumbar', 'cushion-covers',
  'cotton', '', 899, 1250,
  '/collections/wedding.jpg', ARRAY['/collections/wedding.jpg'],
  '', 'A long satin cushion for the front of a dressed bed.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'nursery-cloud', 'Nursery Cloud Set', 'nursery-cloud', 'trendy-prints',
  'cotton', '', 1499, 2100,
  '/collections/cushions.jpg', ARRAY['/collections/cushions.jpg'],
  '', 'A dotted set for a nursery or a first single bed.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;

insert into public.products (
  id, name, slug, category_id, fabric, tag, price, compare_at, image, images,
  summary, description, includes, features, colors, sizes, size_detail, care, published, created_at, updated_at
) values (
  'playday', 'Playday Check Cover', 'playday', 'trendy-prints',
  'cotton', '', 1699, 2400,
  '/collections/dohars.jpg', ARRAY['/collections/dohars.jpg'],
  '', 'A check duvet cover for a bed that gets played on.', '',
  '{}', '[]'::jsonb, '{}',
  '', '', true,
  '2026-01-01T00:00:00.000Z'::timestamptz, now()
)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category_id = excluded.category_id,
  fabric = excluded.fabric,
  tag = excluded.tag,
  price = excluded.price,
  compare_at = excluded.compare_at,
  image = excluded.image,
  images = excluded.images,
  summary = excluded.summary,
  description = excluded.description,
  includes = excluded.includes,
  features = excluded.features,
  colors = excluded.colors,
  sizes = excluded.sizes,
  size_detail = excluded.size_detail,
  care = excluded.care,
  published = excluded.published;
