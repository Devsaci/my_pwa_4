"""
Générateur d'icônes PWA simple pour Port-Mystral
Crée des icônes avec un dégradé et un emoji vague
"""

from PIL import Image, ImageDraw, ImageFont
import os

# Couleurs du thème
COLOR_START = (232, 168, 124)  # #E8A87C
COLOR_END = (201, 169, 97)      # #C9A961

# Tailles d'icônes requises
SIZES = [72, 96, 128, 144, 152, 192, 384, 512]

def create_gradient(width, height, color_start, color_end):
    """Crée un dégradé diagonal"""
    base = Image.new('RGB', (width, height), color_start)
    top = Image.new('RGB', (width, height), color_end)
    mask = Image.new('L', (width, height))
    mask_data = []
    for y in range(height):
        for x in range(width):
            mask_data.append(int(255 * (x + y) / (width + height)))
    mask.putdata(mask_data)
    base.paste(top, (0, 0), mask)
    return base

def create_icon(size):
    """Crée une icône de la taille spécifiée"""
    # Créer l'image avec dégradé
    img = create_gradient(size, size, COLOR_START, COLOR_END)
    draw = ImageDraw.Draw(img)
    
    # Ajouter un cercle blanc semi-transparent au centre
    circle_size = int(size * 0.7)
    circle_pos = (size - circle_size) // 2
    draw.ellipse(
        [circle_pos, circle_pos, circle_pos + circle_size, circle_pos + circle_size],
        fill=(255, 255, 255, 50)
    )
    
    # Ajouter du texte (emoji wave)
    try:
        # Essayer d'utiliser une police qui supporte les emojis
        font_size = int(size * 0.5)
        # Sur Windows, essayer Segoe UI Emoji
        try:
            font = ImageFont.truetype("seguiemj.ttf", font_size)
        except:
            # Fallback sur une police système
            try:
                font = ImageFont.truetype("arial.ttf", font_size)
            except:
                font = ImageFont.load_default()
        
        text = "🌊"
        # Centrer le texte
        bbox = draw.textbbox((0, 0), text, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        position = ((size - text_width) // 2, (size - text_height) // 2 - int(size * 0.05))
        
        draw.text(position, text, font=font, fill=(255, 255, 255))
    except Exception as e:
        print(f"Avertissement: Impossible d'ajouter l'emoji pour la taille {size}: {e}")
        # Dessiner un simple cercle bleu comme fallback
        wave_size = int(size * 0.4)
        wave_pos = (size - wave_size) // 2
        draw.ellipse(
            [wave_pos, wave_pos, wave_pos + wave_size, wave_pos + wave_size],
            fill=(184, 212, 232)  # Bleu clair
        )
    
    return img

def main():
    """Génère toutes les icônes"""
    # Créer le dossier icons s'il n'existe pas
    os.makedirs('icons', exist_ok=True)
    
    print("🎨 Génération des icônes PWA pour Port-Mystral...")
    
    for size in SIZES:
        filename = f'icons/icon-{size}.png'
        print(f"  Création de {filename}...")
        icon = create_icon(size)
        icon.save(filename, 'PNG')
        print(f"  ✓ {filename} créé ({size}x{size}px)")
    
    # Créer aussi le favicon
    print("  Création de favicon.png...")
    favicon = create_icon(32)
    favicon.save('favicon.png', 'PNG')
    print("  ✓ favicon.png créé (32x32px)")
    
    print("\n✅ Toutes les icônes ont été générées avec succès!")
    print(f"📁 Emplacement: {os.path.abspath('icons')}")

if __name__ == '__main__':
    main()
