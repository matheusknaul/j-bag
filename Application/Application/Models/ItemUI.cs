using Core.Entities;

namespace Application.Models
{
    public class ItemUI
    {
        public Item Domain { get; set; }

        // Estados visuais
        public bool IsSelected { get; set; } = false;
        public bool IsExpanded { get; set; } = false;
        public bool IsEditing { get; set; } = false;
        public bool Hover { get; set; } = false;

        // Cache de edição
        public string TempJson { get; set; }
    }
}
