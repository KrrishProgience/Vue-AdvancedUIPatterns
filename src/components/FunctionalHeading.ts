import { h, defineComponent } from 'vue';

export default defineComponent({
  name: 'FunctionalHeading',
  props: {
    level: {
      type: Number,
      required: true,
      validator: (value: number) => value >= 1 && value <= 6
    }
  },
  setup(props, { slots }) {
    return () => {
      // Dynamic tag name based on prop
      const tag = `h${props.level}`;

      // Render the tag with default slot content
      return h(
        tag,
        {
          class: 'dynamic-heading',
          style: {
            color: props.level === 1 ? 'var(--accent-primary)' : 'var(--text-primary)',
            fontSize: `${2.5 - (props.level * 0.25)}rem`
          }
        },
        slots.default ? slots.default() : []
      );
    };
  }
});
