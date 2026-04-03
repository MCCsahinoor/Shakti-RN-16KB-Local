export const isHtmlContent = (content: string): boolean => {
    if (!content || typeof content !== 'string') return false;
    
    // Check for common HTML tags
    const htmlTagRegex = /<[^>]*>/;
    const htmlEntityRegex = /&[a-zA-Z0-9#]+;/;
    
    return htmlTagRegex.test(content) || htmlEntityRegex.test(content);
  };