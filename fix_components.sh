#!/bin/bash
# Script to fix all common component files

cd src/components/common

# Remove all problematic components and let me recreate them cleanly
for file in Button.jsx Card.jsx Modal.jsx SEO.jsx; do
    echo "Cleaning $file..."
    # Remove any lines with literal \n or duplicate closing braces
    sed -i '/\n$/d; /^export default/d' "$file"
    
    # Get component name
    name=$(basename "$file" .jsx)
    
    # Add proper export at the end
    echo "" >> "$file"
    echo "export default ${name};" >> "$file"
    
    echo "Fixed $file"
done

echo "Done fixing components!"
