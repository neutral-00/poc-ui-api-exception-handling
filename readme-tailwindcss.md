# Add Tailwind CSS to angular project


## Reference
> https://angular.dev/guide/tailwind

## Steps
1. install the packages
```
pnpm add tailwindcss @tailwindcss/postcss postcss
```

2. Next, add a .postcssrc.json file in the file root of the project. Add the @tailwindcss/postcss plugin into your PostCSS configuration.

```json
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

3. Add an @import to ./src/styles.css that imports Tailwind CSS.
```css
@import "tailwindcss";
```
4. start using
You can now start using Tailwind's utility classes in your component templates to style your application. Run your build process with ng serve and you should see the styled heading.

For example, you can add the following to your app.html file:
```html
<h1 class="text-3xl font-bold underline">
  Hello world!
</h1>
```
