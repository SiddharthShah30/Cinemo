#!/usr/bin/env python3
"""
Cinemo Icon Generator
Generates all required icons for PWA and Android in Bauhaus style
"""

from PIL import Image, ImageDraw
import os
import sys

def create_bauhaus_icon(size, output_path):
    """Create a Bauhaus-style icon with geometric shapes"""
    # Create image with transparent background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Primary color: #3B82F6 (Cinemo blue)
    primary_color = (59, 130, 246, 255)
    accent_color = (31, 41, 55, 255)  # Dark gray
    
    # Bauhaus design: Geometric play symbol
    padding = int(size * 0.15)
    inner_size = size - (padding * 2)
    
    # Draw main blue rectangle (background)
    draw.rectangle(
        [(padding, padding), (padding + inner_size, padding + inner_size)],
        fill=primary_color
    )
    
    # Draw play triangle (dark)
    play_size = int(inner_size * 0.4)
    center_x = size // 2
    center_y = size // 2
    
    # Triangle points (play symbol)
    triangle_points = [
        (center_x - play_size // 2, center_y - play_size // 2),
        (center_x - play_size // 2, center_y + play_size // 2),
        (center_x + play_size // 2, center_y),
    ]
    draw.polygon(triangle_points, fill=accent_color)
    
    # Save image
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    img.save(output_path, 'PNG')
    print(f"✅ Created {output_path} ({size}x{size})")

def generate_all_icons():
    """Generate all required icon sizes"""
    print("\n🎨 Cinemo Icon Generator (Bauhaus Style)")
    print("=" * 50)
    print()
    
    # Define all required icons
    icons = [
        # PWA Icons
        (96, 'frontend/public/icon-96.png'),
        (192, 'frontend/public/icon-192.png'),
        (512, 'frontend/public/icon-512.png'),
        (192, 'frontend/public/icon-192-maskable.png'),
        (512, 'frontend/public/icon-512-maskable.png'),
        
        # Android Icons
        (192, 'mobile/assets/icon.png'),
        (1024, 'mobile/assets/adaptive-icon.png'),
        
        # Favicon
        (32, 'frontend/public/favicon.ico'),
    ]
    
    print("📦 Generating icons...\n")
    
    for size, path in icons:
        create_bauhaus_icon(size, path)
    
    print()
    print("✅ Icon generation complete!")
    print()
    print("📋 Summary:")
    print(f"   ✅ PWA icons: frontend/public/")
    print(f"   ✅ Android icons: mobile/assets/")
    print(f"   ✅ Favicon: frontend/public/favicon.ico")
    print()
    print("📊 Generated:")
    print(f"   - 3 PWA sizes (96, 192, 512)")
    print(f"   - 2 Maskable variants (192, 512)")
    print(f"   - 2 Android icons (192, 1024)")
    print(f"   - 1 Favicon (32)")
    print()
    print("🚀 Next steps:")
    print("   1. Icons are ready!")
    print("   2. Run: docker-compose up -d")
    print("   3. Open: http://localhost:3000")
    print()

if __name__ == '__main__':
    try:
        generate_all_icons()
    except ImportError:
        print("❌ Error: Pillow library not found!")
        print()
        print("Install it with:")
        print("   pip install Pillow")
        sys.exit(1)
    except Exception as e:
        print(f"❌ Error: {e}")
        sys.exit(1)
