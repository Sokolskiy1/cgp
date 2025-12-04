import json
import os
from django.http import JsonResponse
from django.conf import settings

# Create your views here.

def lessons_list(request):
    json_path = os.path.join(settings.BASE_DIR, 'files_lesson', 'lessons.json')

    try:
        with open(json_path, 'r', encoding='utf-8') as f:
            lessons_data = json.load(f)

        lessons = []
        for lesson_id, lesson_info in lessons_data.items():
            lessons.append({
                'id': int(lesson_id),
                'title': lesson_info['name'],
                'url': lesson_info['url'],
                'instructions': lesson_info['instructions']
            })

        return JsonResponse(lessons, safe=False)
    except FileNotFoundError:
        return JsonResponse({'error': 'Lessons file not found'}, status=404)
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON format'}, status=500)


def lesson_detail(request, lesson_id):
    json_path = os.path.join(settings.BASE_DIR, 'files_lesson', 'lessons.json')

    try:
        with open(json_path, 'r', encoding='utf-8') as f:
            lessons_data = json.load(f)

        lesson_key = str(lesson_id)
        if lesson_key in lessons_data:
            lesson_info = lessons_data[lesson_key]

            lesson_detail = {
                'id': lesson_id,
                'title': lesson_info['name'],
                'url': lesson_info['url'],
                'instructions': lesson_info['instructions']
            }

            return JsonResponse(lesson_detail)
        else:
            return JsonResponse({'error': 'Lesson not found'}, status=404)

    except FileNotFoundError:
        return JsonResponse({'error': 'Lessons file not found'}, status=404)
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON format'}, status=500)
