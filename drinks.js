// The menu. Add a drink by copying a block; the site picks it up.
//   parts   what goes in the glass, in ml or as a count
//   steps   one short action each; "glass" is what the drawing shows once it is done
//           (amounts in a step are picked out in red automatically)
//   garnish 'orange' or 'lime'; mint: true adds a sprig; seeds: 'passionfruit' or 'pomegranate' draws the seeds
const DRINKS = [
  {
    id: 'aperol', name: 'Aperol Spritz', short: 'Aperol',
    taste: 'Bittersweet, orange, very fizzy',
    color: '#ff6a1f', deep: '#c93a0a', pale: '#ffc79a', garnish: 'orange',
    parts: [['90 ml', 'Prosecco'], ['60 ml', 'Aperol'], ['30 ml', 'Soda water'], ['1', 'Orange slice']],
    steps: [
      { do: 'Fill a wine glass with ice.', glass: { ice: 1 } },
      { do: 'Pour in 90 ml of prosecco.', glass: { ice: 1, fill: .5, plain: 1 } },
      { do: 'Add 60 ml of Aperol.', glass: { ice: 1, fill: .82 } },
      { do: 'Top up with 30 ml of soda water.', glass: { ice: 1, fill: 1 } },
      { do: 'Stir once and tuck in the orange slice.', glass: { ice: 1, fill: 1, garnish: 1 } }
    ]
  },
  {
    id: 'hugo', name: 'Hugo Spritz', short: 'Hugo',
    taste: 'Elderflower, mint and lime',
    color: '#c3dc5a', deep: '#4d7a1c', pale: '#ecf5bd', garnish: 'lime', mint: true,
    parts: [['90 ml', 'Prosecco'], ['30 ml', 'Elderflower liqueur'], ['30 ml', 'Soda water'], ['8', 'Mint leaves'], ['1', 'Lime wheel']],
    steps: [
      { do: 'Gently press 8 mint leaves in a wine glass.', glass: { leaves: 1 } },
      { do: 'Fill the glass with ice.', glass: { leaves: 1, ice: 1 } },
      { do: 'Add 30 ml of elderflower liqueur.', glass: { leaves: 1, ice: 1, fill: .3 } },
      { do: 'Pour in 90 ml of prosecco, then 30 ml of soda.', glass: { leaves: 1, ice: 1, fill: 1 } },
      { do: 'Stir once and add the lime wheel.', glass: { leaves: 1, ice: 1, fill: 1, garnish: 1 } }
    ]
  },
  {
    id: 'christmas-hugo', name: 'Christmas Hugo', short: 'Christmas Hugo',
    taste: 'Elderflower, cranberry and pomegranate',
    color: '#ee4a63', deep: '#a8123a', pale: '#c5ead3', garnish: 'lime', mint: true, seeds: 'pomegranate',
    parts: [['90 ml', 'Prosecco'], ['30 ml', 'Elderflower liqueur'], ['30 ml', 'Cranberry juice'], ['30 ml', 'Soda water'], ['1 tbsp', 'Pomegranate seeds'], ['8', 'Mint leaves'], ['1', 'Lime wheel']],
    steps: [
      { do: 'Gently press 8 mint leaves in a glass, then add ice.', glass: { leaves: 1, ice: 1 } },
      { do: 'Add 30 ml each of elderflower and cranberry.', glass: { leaves: 1, ice: 1, fill: .35 } },
      { do: 'Pour in 90 ml of prosecco, then 30 ml of soda.', glass: { leaves: 1, ice: 1, fill: 1 } },
      { do: 'Drop in 1 tbsp of pomegranate seeds.', glass: { leaves: 1, ice: 1, fill: 1, seeds: 1 } },
      { do: 'Stir once and add the lime wheel.', glass: { leaves: 1, ice: 1, fill: 1, seeds: 1, garnish: 1 } }
    ]
  },
  {
    id: 'passionfruit', name: 'Passionfruit Hugo', short: 'Passionfruit',
    taste: 'Elderflower, mint and passionfruit',
    color: '#ffd02e', deep: '#e59400', pale: '#fff0b0', garnish: 'lime', mint: true, seeds: 'passionfruit',
    parts: [['90 ml', 'Prosecco'], ['30 ml', 'Elderflower liqueur'], ['30 ml', 'Soda water'], ['1 tbsp', 'Passionfruit pulp'], ['8', 'Mint leaves'], ['1', 'Lime wheel']],
    steps: [
      { do: 'Gently press 8 mint leaves in a wine glass.', glass: { leaves: 1 } },
      { do: 'Spoon in 1 tbsp of passionfruit pulp, then fill with ice.', glass: { leaves: 1, ice: 1, fill: .16 } },
      { do: 'Add 30 ml of elderflower liqueur.', glass: { leaves: 1, ice: 1, fill: .35 } },
      { do: 'Pour in 90 ml of prosecco, then 30 ml of soda.', glass: { leaves: 1, ice: 1, fill: 1 } },
      { do: 'Stir well and add the lime wheel.', glass: { leaves: 1, ice: 1, fill: 1, garnish: 1 } }
    ]
  },
  {
    id: 'cranberry', name: 'Cranberry Spritz', short: 'Cranberry',
    taste: 'Tart, with a hit of orange',
    color: '#d0183f', deep: '#960f2c', pale: '#ffbfc6', garnish: 'orange',
    parts: [['90 ml', 'Prosecco'], ['60 ml', 'Cranberry juice'], ['30 ml', 'Soda water'], ['1', 'Orange slice']],
    steps: [
      { do: 'Fill a wine glass with ice.', glass: { ice: 1 } },
      { do: 'Pour in 60 ml of cranberry juice.', glass: { ice: 1, fill: .4 } },
      { do: 'Add 90 ml of prosecco.', glass: { ice: 1, fill: .85 } },
      { do: 'Top up with 30 ml of soda water.', glass: { ice: 1, fill: 1 } },
      { do: 'Stir once and tuck in the orange slice.', glass: { ice: 1, fill: 1, garnish: 1 } }
    ]
  },
  {
    id: 'skipper', name: 'Skipper’s Spritz', short: 'Skipper’s',
    taste: 'No alcohol. Fruity and fizzy',
    color: '#ff7a59', deep: '#d32f45', pale: '#ffd3c4', garnish: 'lime', mint: true, seeds: 'passionfruit',
    parts: [['60 ml', 'Pineapple juice'], ['60 ml', 'Cranberry juice'], ['90 ml', 'Soda water'], ['1 tbsp', 'Passionfruit pulp'], ['1', 'Mint sprig'], ['1', 'Lime wheel']],
    steps: [
      { do: 'Spoon 1 tbsp of passionfruit pulp into a wine glass, then fill with ice.', glass: { ice: 1, fill: .12 } },
      { do: 'Pour in 60 ml of pineapple juice.', glass: { ice: 1, fill: .38 } },
      { do: 'Add 60 ml of cranberry juice.', glass: { ice: 1, fill: .64 } },
      { do: 'Top up with 90 ml of soda water.', glass: { ice: 1, fill: 1 } },
      { do: 'Stir well, then add the mint sprig and lime wheel.', glass: { ice: 1, fill: 1, garnish: 1 } }
    ]
  }
];
