// This code runs only after the complete HTML document is loaded
$(document).ready(function () {

    // Print message in browser console (for testing)
    console.log("I am in a new file now");

    // // Another console message
    console.log("we are using jQuery");

    // // Basic jQuery syntax reminder:
    // // $('selector').action()

    // // Select ALL <p> (paragraph) elements
    // // and attach a click event to them
    // $('p').click(function () {

    //     // This message will print when any <p> is clicked
    //     console.log("You clicked on paragraph", this);

    //     // 'this' refers to the paragraph that was clicked
    //     // $(this) converts it into a jQuery object

    //     // Uncomment below line if you want to hide the clicked paragraph
    //     // $(this).hide();
    // });

    // // ❌ DO NOT use the line below unless you want auto-click on page load
    // // $('p:first').click();

    // $('p').hover(function (){
    //     // console.log("you hovered through the paragraph");
    //     // alert("You hovered thorugh the paragraph")
    // })

    // Events in jQuery
    // Mouse Events = click, doubleclick. mouseenter, mouseleave
    // KeyboardEvent = keypress, keydown, mediaKeyStatusMap
    // form Events = submit, change, focus, blur
    // document/window events = load, resize, scroll, unload

    // $('p').dblclick(function(){
    //     console.log("you double click on p", this);
        
    // })

    // $('p').mouseenter(function(){
    //     console.log("you entered: ", this);
    //     // This is mouse enter function
    // })

    // $('p').mouseleave(function(){
    //     console.log("you leave: ", this);
    //     // This is mouse leave function
    // })

    // $('p').mousedown(function(){
    //     console.log("you down the mouse: ", this);
    //     // This is mouse down function
    // })

    // $('p').mouseup(function(){
    //     console.log("you mouseUp: ", this);
    //     // This is mouseUp function
    // })

//     $('p').hover(function(){
//         console.log("you hover on: ", this);
//         // This is mouse enter function
//     },
//     function(){
//         console.log("Thanks for coming");
        
//     }
// )

// $('p').click(function(){
//     console.log("You clicked on p", this);
    
// })
    

// Demostrate the on Method
// $('p').on(
//     {
//     click: function(){
//     console.log("Thanks for clicking: ", this);   
//     },
//     mouseleave:function(){
//         console.log("Mouse Leave");
        
//     }

// })


// $('#lor').hide(1000, function(){
//     console.log("hidden");
    
// });

// $('#lor').show(1000, function(){
//     console.log("showing");
    
// });

$('#but').click(function(){
    $('#lor').fadeOut(1000);
})

// $('#but').click(function(){
//     $('#lor').fadeIn(1000);
// }) 


// $('#lor').slideUp(5000) // slideDown, slideToggle

// Animate function in JQuery
// $('#lor').animate({
//     opacity:0.3,
//     height: '150px',
//     width: '350px'

// }, 2000)


$('#lor').animate({opacity:0.3}, 4000)
$('#lor').animate({opacity:0.9}, 1000)
$('#lor').animate({width:'300px'}, 13000)
$('#lor').animate({opacity:0.3}, 4000)






});
